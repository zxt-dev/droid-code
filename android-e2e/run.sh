set -x
adb wait-for-device
adb install -r app.apk
adb shell am start -n dev.zxt.droidcode/.MainActivity
sleep 25
SOCK=$(adb shell cat /proc/net/unix | grep -o 'webview_devtools_remote_[0-9]*' | sort -u | head -1)
echo "socket: $SOCK"
adb forward tcp:9222 localabstract:$SOCK
curl -s http://127.0.0.1:9222/json/version | head -3
adb shell svc wifi disable
adb shell svc data disable
sleep 3
node android-e2e/test.js 2>&1 | tee /tmp/android-e2e.txt
