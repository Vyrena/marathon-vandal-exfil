# Install Vandal Exfil

[Android phone](#android-phone) · [Windows installer](#windows-installer) · [Manual ADB](#manual-installation) · [Troubleshooting](#troubleshooting)

Choose one method. Exfil runs on the **watch** and requires **Wear OS 5 or later**. Tested on Galaxy Watch8.

## Android phone

You can install from your phone over Wi-Fi without a computer. These steps follow the [Wear Installer 2 developer’s guide](https://freepoc.org/wear-installer-2-help-page/). Exfil 3.3 was tested with desktop ADB. The phone method hasn’t been tested with Exfil yet.

1. **On your Android phone**, install [Wear Installer 2 by Malcolm Bryant](https://play.google.com/store/apps/details?id=org.freepoc.wearinstaller2) from Google Play. Save [Vandal-Exfil.apk](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Vandal-Exfil.apk) in **Downloads**. Leave the APK there for Wear Installer 2.
2. **Prepare your watch.** Connect both devices to the same trusted Wi-Fi and keep the watch awake. On a Galaxy Watch, open **Settings → About watch → Software information** and tap **Software version** five times. For other watches, see [Google’s Wear OS guide](https://developer.android.com/training/wearables/get-started/debug-wifi).
3. **Connect.** On the watch, open **Settings → Developer options**. Turn on **ADB debugging** and **Wireless debugging**. Enter the watch’s IP address in Wear Installer 2 and tap **Done**.
4. **Pair once.** If your phone already appears under **Paired devices** on the Wireless debugging screen, skip to step 5. Otherwise, in Wear Installer 2 choose **Pair with watch → Enable**. On the watch, tap **Pair new device**. In the phone app, enter the six-digit code, a space, then the pairing port. Tap **Done** and wait for pairing to succeed.
5. **Enter the connection port.** Return to the watch’s main **Wireless debugging** screen. Find the number after the IP address and enter it in the port field on Wear Installer 2’s home screen. This is usually different from the pairing port.
6. **Install.** In Wear Installer 2, tap **Custom APK → Downloads → Vandal-Exfil.apk → Install**. [Select the face and turn off debugging](#finish-on-the-watch).

## Windows installer

1. Install [Node.js LTS](https://nodejs.org/en/download) and [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools). Add the folder containing `adb.exe` to your PATH. Check that `node --version` and `adb version` work in a new terminal.
2. Download the [Windows ZIP](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Exfil-3.3-Installer.zip) and extract all files together. It includes the signed APK.
3. [Prepare your watch for a computer](#prepare-your-watch-for-a-computer), then run **Install-Exfil.cmd**. If already paired, press Enter at the first prompt. Otherwise, tap **Pair new device** on the watch and enter its pairing address and code when prompted.
4. Return to the main **Wireless debugging** screen and enter its connection address as `IP:PORT`. Check the watch model and press **Y**. The [helper](../installer/watch-setup.cjs) checks the APK hash, watch type, software compatibility and installed version.
5. [Select the face and turn off debugging](#finish-on-the-watch).

## Manual installation

On Windows, macOS or Linux, download [Vandal-Exfil.apk](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Vandal-Exfil.apk) and install [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools). [Prepare the watch](#prepare-your-watch-for-a-computer), then open a terminal in the APK folder with `adb` on your PATH.

Use the IP and pairing port from **Pair new device**. Skip this command if the computer is already paired.

```sh
adb pair WATCH_IP:PAIR_PORT
```

Enter the pairing code when prompted. Go back to the main **Wireless debugging** screen. Use its current IP and connection port in both commands below.

```sh
adb connect WATCH_IP:CONNECT_PORT
adb -s WATCH_IP:CONNECT_PORT install -r Vandal-Exfil.apk
```

After ADB reports success, [select the face and turn off debugging](#finish-on-the-watch).

### Prepare your watch for a computer

1. Connect the watch and computer to the same trusted Wi-Fi network. Keep the watch awake.
2. On a Galaxy Watch, open **Settings → About watch → Software information** and tap **Software version** five times. For other models, see [Google’s Wear OS guide](https://developer.android.com/training/wearables/get-started/debug-wifi).
3. In **Settings → Developer options**, enable **ADB debugging** and **Wireless debugging**. Leave the Wireless debugging screen open.

## Finish on the watch

1. Turn off **Wireless debugging** and **ADB debugging** when finished, even if you cancel.
2. Press and hold the current face **on the watch**. Swipe to **Add watch face**, open it, scroll to **Vandal Exfil** and tap it. If Exfil was already selected, wake the watch to see the update.
3. To see the lime portrait, enable **Settings → Display → Always On Display**.

## Troubleshooting

- **Paired but can’t connect?** Recheck the connection port on the main Wireless debugging screen. The pairing port is temporary, and the connection port can change after Wi-Fi reconnects.
- **Installed but missing?** Open **Add watch face** on the watch. The phone’s favorites carousel may only show faces you’ve already selected. Exfil has no app launcher icon.
- **Downloaded a source archive?** Use the signed APK or Windows installer from the [v3.3 release](https://github.com/Vyrena/marathon-vandal-exfil/releases/tag/v3.3). [SHA-256 checksums](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/SHA256SUMS.txt) are available for both.
- **Wondering when the animation stops?** The 9.75-second loop plays while the face is active. Ambient mode shows a static portrait. Version 3.3 has no separate trigger for the system Power saving switch.

[Return to the preview and downloads](../README.md)
