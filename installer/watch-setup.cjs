'use strict'
const fs = require('node:fs')
const path = require('node:path')
const net = require('node:net')
const {createHash} = require('node:crypto')
const {spawnSync} = require('node:child_process')
const {createInterface} = require('node:readline/promises')
const faces = [['Exfil','Vandal Exfil 3.3','B90A932F7A4D7D704CBA422995CBB6485E6EEEF7E87F71504837C7E6D554635F']]
function adb(args,input) {
  const proc = spawnSync('adb.exe',args,{encoding:'utf8',input,windowsHide:true,timeout:args.includes('install')?120000:40000,cwd:process.env.SystemRoot||'C:\\Windows'})
  const message = [proc.stdout,proc.stderr].filter(Boolean).join('\n').trim()
  if (proc.error) throw new Error(proc.error.code==='ENOENT'?'ADB is missing. See Install.txt.':proc.error.message)
  if (proc.status!==0) throw new Error(message || 'ADB did not complete the command.')
  return message
}
function validateAddress(value) {
  const [host,port,...rest] = value.split(':')
  return !rest.length && net.isIPv4(host) && /^\d{1,5}$/.test(port) && Number(port)>0 && Number(port)<=65535
}
function files(selection) {
  return selection.map(([id,label,hash])=>{
    const file=path.join(__dirname,'Vandal-'+id+'.apk')
    if (!fs.existsSync(file) || createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase()!==hash) {
      throw new Error('Missing or changed file '+path.basename(file)+'. Keep the original APKs next to the installer.')
    }
    return {file,label,id}
  })
}
async function install(ask,run=adb,log=console.log) {
  const request=async (msg,valid)=>{
    while(true) {
      const answer=(await ask(msg)).trim()
      if (/^q$/i.test(answer)) throw new Error('Canceled.')
      if (valid(answer)) return answer
      log('Please check the value on the watch and try again. Type Q to quit.')
    }
  }
  const chosen=files(faces)
  run(['version'])
  log('VANDAL EXFIL 3.3   /   WEAR OS\n\nOn the watch, join the same Wi-Fi as the PC. Keep the watch awake.')
  log('Open Settings > About watch > Software information > Software version.')
  log('Tap Software version five times to enable Developer options if needed.')
  log('In Developer options enable ADB debugging and Wireless debugging.')
  log('If needed, tap Pair new device in Wireless debugging. Type Q at any prompt to quit.\n')
  const pairing=await request('Pairing IP:port (press Enter if already paired with this PC) > ',v=>!v||validateAddress(v))
  if (pairing) {
    const pin=await request('Six-digit pairing code from the watch > ',v=>/^\d{6}$/.test(v))
    const response=run(['pair',pairing],pin+'\n')
    if (!/successfully paired/i.test(response)) throw new Error('Pairing failed. Reopen Pair new device and use the new code.')
    log('Paired. Go back one screen on the watch.')
  }
  log('\nOn the main Wireless debugging screen, find IP address & port.')
  log('This port usually differs from the pairing port. Include the colon and port.')
  const target=await request('Connection IP:port > ',validateAddress)
  const response=run(['connect',target])
  if (!/\bconnected to\b/i.test(response)||/failed|unable|cannot/i.test(response)) throw new Error(response || 'Connection failed. Check the connection port and Wi-Fi.')
  const watch=(...args)=>run(['-s',target,...args])
  if (!/^feature:android\.hardware\.type\.watch\s*$/m.test(watch('shell','pm','list','features'))) throw new Error('Could not confirm this is a watch. No APKs installed.')
  const model=watch('shell','getprop','ro.product.model').trim().replace(/[^\w .()-]/g,'')
  log('\nConnected to '+(model||'watch')+' at '+target+'\n')
  const api=Number(watch('shell','getprop','ro.build.version.sdk').trim())
  if(!Number.isInteger(api)||api<34) throw new Error('This face requires Wear OS 5 or later (API 34+). Check the watch software version.')
  log('Ready to install or update '+chosen.map(s=>s.label).join(', ')+'.')
  if(!/^y(es)?$/i.test((await ask('Install on this watch now? [y/N] > ')).trim())) {
    log('Canceled. No APKs installed.')
    return
  }
  const failed=[]
  for (const item of chosen) {
    log('Installing '+item.label+' ...')
    try {
      const result=watch('install','-r',item.file)
      if(!/^Success\s*$/im.test(result)) throw new Error(result||'No success message from the watch.')
      const pkg='studio.dial.vandal.'+item.id.toLowerCase()
      if(!watch('shell','pm','path',pkg).includes('package:')) throw new Error('Installation could not be verified.')
      if (!/versionName=3[.]3\b/.test(watch('shell','dumpsys','package',pkg))) throw new Error('Expected version 3.3. Check the installed version.')
      log('  Installed Vandal Exfil 3.3')
    } catch (e) {
      failed.push(item.id)
      log('  '+e.message)
    }
  }
  if(failed.length<chosen.length) log('\nLong-press the watch face, swipe left to Add watch face, then scroll to Vandal Exfil.')
  if(failed.length) throw new Error('Please check the messages above for '+failed.join(', ')+'.')
}
module.exports={install,files,faces,validateAddress}
if(require.main===module) {
  const terminal=createInterface({input:process.stdin,output:process.stdout})
  install(q=>terminal.question(q)).catch(e=>{console.error('\n'+e.message);process.exitCode=1}).finally(()=>{
    terminal.close()
    console.log('\nTurn off Wireless debugging and ADB debugging on the watch when finished.')
  })
}
