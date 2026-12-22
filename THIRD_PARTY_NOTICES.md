# Third-party software and assets

The MIT license at the repository root covers original CookAlong code and the
deliberately included numeric example. It does not relicense dependencies,
manufacturer documents, trademarks, or user-supplied media.

CookAlong integrates Python, NumPy, OpenCV, Matplotlib, Picamera2/libcamera,
Adafruit Blinka and its MLX90640 driver, and the optional Google Gen AI SDK.
Optional media tools use Chromium, FFmpeg, and websockets. Consult each installed
package's metadata and upstream license when redistributing a build or binary;
those dependencies are installed separately and are not vendored here.

The built-in recipe steps are short project instructions in
`web/chef_knowledge.py`. User-created recipes and recordings remain local.
Hardware manufacturer names identify compatible components and do not imply
endorsement. Build photos and demo footage should be published only with the
owner's permission and after privacy review.
