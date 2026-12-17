# Build QuickCrypto's iOS dependency from the same upstream LTS release as Android.
Pod::Spec.new do |s|
  s.name = 'OpenSSL-Universal'
  s.version = '3.5.10'
  s.summary = 'OpenSSL static libraries for iOS devices and simulators'
  s.homepage = 'https://www.openssl-library.org'
  s.license = { :type => 'Apache-2.0', :file => 'LICENSE.txt' }
  s.author = 'The OpenSSL Project Authors'
  s.platform = :ios, '15.1'
  s.source = {
    :http => "https://github.com/openssl/openssl/releases/download/openssl-#{s.version}/openssl-#{s.version}.tar.gz",
    :sha256 => '809c73022dfbda5dc7c6c6908cb838d59cbbace61c02f4e6b5cbf0b3c456ca03'
  }
  s.vendored_frameworks = 'OpenSSL.xcframework'
  s.prepare_command = <<~'SH'
    set -eu
    root="$PWD"
    export IPHONEOS_DEPLOYMENT_TARGET=15.1
    build_slice() (
      mkdir "$1"
      cd "$1"
      perl ../Configure "$2" no-shared no-tests no-apps no-module no-dso
      make -j6 build_libs
      xcrun libtool -static -o libOpenSSL.a libssl.a libcrypto.a
      mkdir -p Headers/openssl
      cp -L ../include/openssl/*.h include/openssl/*.h Headers/openssl/
    )
    build_slice device ios64-xcrun
    build_slice sim-arm64 iossimulator-arm64-xcrun
    build_slice sim-x86_64 iossimulator-x86_64-xcrun
    # CocoaPods uses one linker name for all slices.
    diff -qr sim-arm64/Headers sim-x86_64/Headers
    mkdir simulator
    xcrun lipo -create sim-arm64/libOpenSSL.a sim-x86_64/libOpenSSL.a -output simulator/libOpenSSL.a
    xcodebuild -create-xcframework \
      -library "$root/device/libOpenSSL.a" -headers "$root/device/Headers" \
      -library "$root/simulator/libOpenSSL.a" -headers "$root/sim-arm64/Headers" \
      -output "$root/OpenSSL.xcframework"
  SH
end
