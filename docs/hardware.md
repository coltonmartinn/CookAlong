# Hardware and assembly

## Bill of materials

This is a record of the build being documented, not a verified shopping cart. The host model was read from `/proc/device-tree/model`; the camera and thermal models come from the current software adapters. Confirm the physical modules during assembly. Purchase prices and exact SKUs are pending; no total cost is claimed.

| Part | Quantity | Purpose | Verification / cost |
| --- | ---: | --- | --- |
| Raspberry Pi 5 Model B | 1 | Capture, processing, and web server | Host reports Rev 1.1; about 7.9 GiB OS-visible RAM (8 GB class); cost pending |
| OV5647 CSI camera module | 1 | RGB capture | Adapter targets this sensor; board vendor/lens pending |
| Pi 5-compatible CSI ribbon/adapter | 1 | Camera connection | Match both connector ends; length pending |
| MLX90640 breakout | 1 | 32 × 24 thermal capture | Confirm vendor, field of view, and supply pin labels |
| I²C cable / jumper leads | 1 set | SDA, SCL, power, and ground | Connector type and length pending |
| Pi-compatible USB-C power supply | 1 | Stable power | Exact supply pending |
| Boot storage | 1 | OS, application, and recordings | Capacity and type pending |
| Rigid camera/sensor mount | 1 | Hold optical alignment | Design, materials, dimensions, and fixings pending |
| Cable retention / strain relief | As needed | Prevent pulling on the camera and GPIO connectors | Document installed arrangement |
| Cooling / enclosure | As fitted | Protect and cool electronics | Record the actual assembly |
| Browser-capable phone or computer | 1 | User interface | Existing device; optional separate display |

Manufacturer references: [Raspberry Pi hardware](https://www.raspberrypi.com/documentation/computers/raspberry-pi.html), [camera hardware](https://www.raspberrypi.com/documentation/accessories/camera.html), and [Adafruit MLX90640 guide](https://learn.adafruit.com/adafruit-mlx90640-ir-thermal-camera/python-circuitpython). The Adafruit guide describes its own board; verify your board before following its power wiring.

## Connections

Power the Pi down and disconnect power before attaching the CSI cable or GPIO wiring. Use the pin labels on the actual breakout and its vendor's supply specification.

| MLX90640 signal | Pi connection | Physical header pin |
| --- | --- | ---: |
| SDA | GPIO2 / SDA1 | 3 |
| SCL | GPIO3 / SCL1 | 5 |
| GND | Ground | 6 |
| Supply | Per the breakout documentation; 3.3V only if supported | Pin 1 provides 3.3V |

Pi GPIO uses 3.3V logic. The supply row is conditional because the actual breakout is not yet identified. CSI connects to a camera connector using the correct Pi 5 ribbon/adapter, not the GPIO header.

```mermaid
flowchart LR
    P[Pi 5] <-->|CSI ribbon| C[OV5647]
    P <-->|SDA GPIO2 / SCL GPIO3| T[MLX90640 breakout]
    P --- G[Shared ground]
    G --- T
    U[Power supply] --> P
```

## Mount and calibrate

**Current build status (December 22, 2026):** both sensor endpoints return healthy
data. An initial uncalibrated demo take was cancelled and excluded. The owner
has since recalibrated the cameras, and the server now holds a versioned
four-point cooktop profile. Verify the overlay at independent positions before
presenting aligned-overlay performance or evaluating region-based cooking cues.
The subsequent water-heating recording showed RGB framing drift. Its cause was
not determined; recheck the mount and calibration before the next session.

1. With the cooktop off and cool, assemble and photograph the mount away from the cooking area. Record the exact modules and connectors.
2. Mount the cameras rigidly with a shared useful field of view. Follow the stove/hood manufacturer's clearance instructions; keep electronics and cables clear of heat, steam, grease, cookware, and ventilation paths. No universal mounting height has been validated for this build.
3. Add strain relief. Measure the camera-to-cooktop height, camera separation, angles, and mount attachment points. Save these in CookAlong's mount notes and complete the table below.
4. Check image orientation, focus, and framing with the final camera configuration. Install the software using the operating guide; Picamera2/libcamera must work on the Pi first.
5. In Calibrate, select **Mount moved · clear old alignment**, complete mount checks, and run the appropriate camera alignment profile. Use the pan profile for pan-surface guidance and the cooktop profile for burner locations.
6. Verify alignment at several stationary target positions. Record quality score, reprojection RMSE, and maximum error. Any later camera movement, zoom, or orientation change requires recalibration.
7. Record a short supervised session, stop it cleanly, and inspect the saved run before filming the main demo.

| Build measurement | Value |
| --- | --- |
| Camera height above cooktop | Pending measurement |
| Camera separation and orientation | Pending measurement |
| Mount fixing and material | Pending confirmation |
| Lens / field of view | Pending module identification |
| Calibration quality / RMSE / maximum error | Pending new calibration |

## Photos to add

Capture the complete installation, a labeled close-up of both sensors, the powered-off wiring, cable routing, and the mount attachment. Add images to `docs/assets/` after reviewing the background for private information. Record actual parts and dated receipts or supplier quotes before adding prices.
