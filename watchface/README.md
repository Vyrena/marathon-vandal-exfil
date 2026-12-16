# Rebuilding Exfil 3.3

The manifest, watch face layout and picker metadata are in this directory. The artwork, bitmap digits and edited animation are packaged in the [v3.3 APK](https://github.com/Vyrena/marathon-vandal-exfil/releases/download/v3.3/Vandal-Exfil.apk). The original movie and release signing key are outside this repository.

To rebuild the face, install Python 3.9+, Android SDK Platform 35 and Android SDK Build-Tools 35. Run from the repository root, replacing the three example paths with your own.

```sh
python watchface/build.py path/to/Vandal-Exfil.apk path/to/platforms/android-35/android.jar path/to/build-tools/35.0.0
```

The build checks the reference APK against its pinned SHA-256 hash and reads only the expected drawable entries. It compiles them with the local XML and writes an aligned, **unsigned** APK to `build/Exfil-unsigned.apk`. Use a separate package name in `AndroidManifest.xml` for a personal fork so it can coexist with the release.

To install your own build, [sign it with your own key](https://developer.android.com/tools/apksigner) and use manual ADB installation. The Windows installer accepts only the published 3.3 APK.
