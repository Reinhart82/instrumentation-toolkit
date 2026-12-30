# Instrumentation Toolkit

A small, dependency-free, open-source educational project for industrial instrumentation and process control.

## Current features

### 4–20 mA signal converter
- Converts loop current into an engineering value.
- Supports configurable Lower Range Value (LRV) and Upper Range Value (URV).
- Allows a custom engineering unit such as bar, °C, or m³/h.
- Flags current readings outside the nominal 4–20 mA range.
- Runs entirely in the browser; no data is transmitted.

## Run locally

No installation or build tools are required.

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Enter the configured LRV, URV, unit, and measured loop current.

## Calculation

For a linear 4–20 mA transmitter:

`Process Value = LRV + ((Current_mA - 4) / 16) * (URV - LRV)`

Example: for a 0–100 bar range, 12 mA corresponds to 50 bar.

## Scope and safety

This project is an educational calculator, not a calibration standard, control system, or safety instrumented function. Always check the instrument datasheet, configured range, site procedures, and applicable standards before using calculated values in real work.

## Roadmap

- [ ] Add pressure and temperature unit converters.
- [ ] Add a documented PID response simulator.
- [ ] Add test cases for signal scaling and boundary conditions.
- [ ] Improve accessibility and add translated interface text.

## Contributing

Bug reports, documentation improvements, and carefully tested feature suggestions are welcome. Please include the calculation inputs and expected result when reporting a calculation issue.

## License

MIT License. See [LICENSE](LICENSE).
