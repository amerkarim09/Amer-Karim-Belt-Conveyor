# Amer Karim — Belt Conveyor Capacity (قدرة السير الناقل)

An Arabic materials-handling page: the tonnage a belt carries, the power needed to lift that tonnage, and the belt speed a required tonnage needs. Venturi Flow measures a liquid's flow; this page is the same question for a belt carrying solids.

Live page: https://amerkarim09.github.io/Amer-Karim-Belt-Conveyor/

## What it does

**Card 1 — the tonnage.** With load cross-section A, belt speed v and bulk density ρ,

    Q = 3600 A v ρ  t/h

A 0.05 m² load at 1.5 m/s of a material at 1.6 t/m³ carries 432 t/h, which is 0.08 t on every metre of belt and 270 m³ in an hour.

**Card 2 — the power to lift it.** Raising that tonnage by H metres takes

    P = Q g H / 3600

and 432 t/h lifted 10 m needs 11.772 kW, with 1177.2 N of weight arriving every second.

**Card 3 — the speed a tonnage needs.** Turned round,

    v = Q / (3600 A ρ)

so 432 t/h on the same belt wants 1.5 m/s, which is 90 m/min.

## Refusals (all in Arabic)

- A load cross-section, a belt speed, a bulk density, a tonnage or a lift height of zero or less.
- Anything that is not a number.

## Limits

- A horizontal belt, or a lift counted separately. The page gives the power to raise the load, not the power to run an empty belt, to turn it over pulleys or to overcome the belt's own rolling resistance and the idlers.
- The load cross-section is an input. The page does not work out the section from the belt width, the trough angle and the surcharge angle, which is the next step in a real design.
- No belt strength, no tension, no sag between idlers and no starting torque. A loaded belt needs more to start than it does to run, and the page does not model that.
- No spillage, no moisture and no degradation of the material: the bulk density is a single number the page takes on trust.
- Tonnage in tonnes per hour and density in tonnes per cubic metre. A student working in kg and m³ should divide by 1000 first.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.