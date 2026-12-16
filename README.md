# Marathon · Vandal Exfil

An unofficial animated **Wear OS** watch face. Vandal cycles through eight shots from the *Marathon* reveal cinematic, then ends with the yellow gloves and blue hair. The always-on display keeps that pose in lime halftone.

**[Download the APK](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Vandal-Exfil.apk)** · **[Windows installer](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Exfil-3.3-Installer.zip)** · [Video preview](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Active-to-AOD.mp4)

![Active Exfil face with the animated scene on the left and its static always-on portrait on the right](docs/exfil.webp)

**Left** · A silent 9.75-second loop at 24 fps. **Right** · The static always-on display. [View a still at full size](docs/Active-and-AOD.png).

The watch shows your local time in 12- or 24-hour format, weekday, day of the month and battery level. The preview uses sample data. Version 3.3 keeps the animation running while the face is active. The watch controls when it enters ambient mode. There is no separate trigger for system Power saving.

## Compatibility

Tested on a **Samsung Galaxy Watch8**. The face uses [Watch Face Format 2](https://developer.android.com/training/wearables/wff) and requires **Wear OS 5 or later** (API 34+). Designed for round screens. Other models have not been tested.

Install on the **watch itself**. The APK contains the face and its resources, requires no app permissions and has no phone component. You only need one of the two installation methods below.

## Get the watch ready

1. Put the watch and computer on the same trusted Wi-Fi network. Keep the watch awake.
2. On a Galaxy Watch, open **Settings → About watch → Software information** and tap **Software version** five times. On other models, follow the [Wear OS wireless debugging guide](https://developer.android.com/training/wearables/get-started/debug-wifi).
3. In **Settings → Developer options**, enable **ADB debugging** and **Wireless debugging**.
4. If this is your first connection, choose **Pair new device**. The pairing address and code are temporary. After pairing, return to **Wireless debugging** for the connection address. **The pairing port and connection port are usually different.**

## Windows installer

Install [Node.js LTS](https://nodejs.org/en/download) and [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools). Add the folder containing `adb.exe` to your PATH. In a new terminal, check that `node --version` and `adb version` both work.

1. Download the [installer ZIP](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Exfil-3.3-Installer.zip) from the release. Extract all files together.
2. Run **Install-Exfil.cmd**. Enter the pairing address and code, or press Enter at the first prompt if already paired.
3. Enter the connection address from the main Wireless debugging screen. Check the watch model and press **Y** to install. The [helper](installer/watch-setup.cjs) checks the APK hash, watch type, Android API level and installed version.

## Manual installation

On Windows, macOS or Linux, download the [APK](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Vandal-Exfil.apk) and install [Android SDK Platform-Tools](https://developer.android.com/tools/releases/platform-tools). Open a terminal in the APK folder with `adb` on your PATH. Substitute the addresses from your watch below. Skip the first line if already paired.

```sh
adb pair WATCH_IP:PAIR_PORT
adb connect WATCH_IP:CONNECT_PORT
adb -s WATCH_IP:CONNECT_PORT install -r Vandal-Exfil.apk
```

## Select the face

Press and hold your current face **on the watch**. Swipe to **Add watch face**, open it, and scroll down to **Vandal Exfil**. Select it once to add it to your favorites. The phone's **My watch faces** carousel may only show faces you have already added.

- If the face is already active, wake the watch to see the update.
- To see the dithered portrait, enable **Always On Display** in the watch's Display settings.
- If pairing succeeds but the connection fails, check the connection port again. It can change when Wi-Fi reconnects.
- **Turn off Wireless debugging and ADB debugging when finished.**

## Release files and source

The [v3.3 release](https://github.com/Vyrena/marathon-vandal-exfil/releases/tag/v3.3) includes the signed APK, a Windows ZIP containing the same APK, a video preview and [SHA-256 checksums](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/SHA256SUMS.txt). GitHub's automatic source archives contain the project files. Use a release download for installation.

The [watch face layout](watchface/res/raw/watchface.xml) and [installer](installer/) are available for inspection. See the [build notes](watchface/README.md) for a local rebuild using the artwork bundled in the release.

## Credits

Free, non-commercial fan project. Unofficial and unaffiliated with Bungie or Samsung. Based on [Marathon | Reveal Cinematic Short](https://www.youtube.com/watch?v=fvbEnWLRo1s), directed by Alberto Mielgo and co-produced by Bungie. Marathon, its characters and cinematic imagery belong to their respective rights holders. No ownership of the original material is claimed.

[Bungie's fan content guidelines](https://help.bungie.net/hc/en-us/articles/360049201911-Intellectual-Property-and-Trademarks) · [Font credits and licenses](Font-licenses.txt)
