# Driving playtest and engineering audit

December 7, 2026 · Baseline for published-build comparisons: `2909a29`.

The most consequential moment in this build is entering a junction at speed. The road, signal, lead vehicle and camera must agree about what happens next. A more detailed storefront has little value if the car can pass through the rail outside it. This pass concentrated on contact, traffic anticipation, feedback and rendering work that scales with the visible neighbourhood.

## Comparison with AAA open worlds

Forza Horizon 5 ties its weather and terrain to individual biomes. In RossoGT, changing the rain switch affects grip, visibility and the road across the whole map at once. The useful benchmark here is whether a driver can read a change in conditions from the surface, the car's motion and its sound. This build improves all three cues. Local weather moving across a route remains a larger project. [Playground Games on Mexico’s biomes](https://forza.net/news/exploring-forza-horizon-5-biomes-and-seasons)

The Crew Motorfest builds themed playlists around particular vehicles, places and driving skills. RossoGT's three short activities repeat across all regions. Giving the shuttle real destinations beside existing stops or service areas makes more use of the current map without expanding the activity menu. [Ubisoft’s Motorfest starting guide](https://news.ubisoft.com/en-us/article/17QtIpcr3kv3IsaEZsWUJ6/the-crew-motorfest-starting-guide)

## Ranked findings

Rows are grouped by player impact. **Addressed** includes the physics and presentation improvements carried into this release from the local working tree. **Open** describes observable behavior or a limitation established by inspecting the named subsystem. A visible limitation is not a measured frame-time bottleneck.

### Highest impact — trust in the road, camera and controls

| # | Finding and player consequence | Disposition |
|---|---|---|
| 1 | Regional shoulder rails had geometry but no matching collision test. A driver could leave the motorway through steel. | Addressed. Collision distance follows the generated rail polylines. |
| 2 | Median collision used a different endpoint rule from rail construction. A visibly open turnaround could block a crossing. | Addressed. Rail gaps now break the collision polyline too. |
| 3 | Rail cutouts were selected at the first sample of a 24-segment block. This could close part of an exit or remove a long stretch of unrelated barrier. | Addressed. Segment-level opening decisions bound each strip. |
| 4 | Motorway service lanes ended short of the service forecourt. The last leg to the fuel area could require driving over grass. | Addressed. A paved, driveable connector joins each regional highway forecourt. |
| 5 | Buildings used circular footprints. On rectangular buildings a driver could hit empty pavement or enter a corner. | Addressed. Main building collision uses oriented footprint dimensions. |
| 6 | Even a shallow scenery strike discarded all forward speed. A minor rail scrape felt like a head-on crash. | Addressed. Shallow contacts can retain tangential travel. Blocked approaches stop. |
| 7 | The chase boom could pass through a building behind the car and put the camera inside its facade. | Addressed for registered regional structures. The camera shortens its sightline at the first obstruction. |
| 8 | Traffic braked for a red signal only within a narrow distance window. A vehicle could leave that window while still moving. | Addressed. Stopping speed and remaining clearance are measured to the crossing. |
| 9 | The follower used its own speed in a binary gap check, regardless of whether the leader was stationary or travelling with it. Convoys could pulse between throttle and brake. | Addressed. Target speed includes leader speed, reaction distance and braking room. |
| 10 | Quality adaptation discarded every frame over 100 ms. A machine continuously below 10 FPS could miss every opportunity to reduce quality. | Addressed. Sustained slow frames contribute to the adaptation window. |
| 11 | A full scene was rendered repeatedly while paused. Phone users could leave the GPU busy on a stationary resume screen. | Addressed. Pause draws one frame and redraws on resize. |
| 12 | Hidden and distant actors retained slots in every animated instance draw. Suppressing an actor by zero-scaling its matrices still submitted those instances. | Addressed. Nearby visible owners populate a compact instance range. |
| 13 | Urban side streets and motorway ramps carry no AI journeys. A turn off the main corridor can empty the world immediately. | Open. Connected traffic routes, turning reservations and junction conflict tests belong together. |
| 14 | Traffic approaching a terminus eventually stops. A driver remaining at the end can watch a queue accumulate. | Open. A visible turning manoeuvre needs a traversable return path and queue clearance. |
| 15 | A fraction of the car can overlap scenery before the player-centre clearance test rejects movement. Long noses and angled impacts expose this most clearly. | Open. The scenery probe approximates the vehicle footprint. |
| 16 | Regional road elevations are flat. Crests, downhill braking and sight distance over hills cannot influence a run. | Open. Elevation must be shared by road geometry, props, traffic, player contacts and map queries. |
| 17 | Off-axis tyre slip has no independent velocity state. The body can lean through a bend while the chassis velocity remains aligned with its heading. | Open. High-speed transient handling remains an arcade approximation. |

### High impact — motion, world behavior and driving feedback

| # | Finding and player consequence | Disposition |
|---|---|---|
| 18 | One wheelbase controlled yaw for all four cars, diminishing differences between the short Ferrari and longer BMW. | Addressed. Steering uses model-specific wheelbase. |
| 19 | Yaw snapped to its requested rate as soon as the steering angle changed. | Addressed. Yaw builds and relaxes with speed and available grip. |
| 20 | Inside and outside front wheels steered through the same angle in tight turns. | Addressed. Front wheel angles account for their lateral positions. |
| 21 | Body pitch and roll used first-order interpolation. The body could not rebound after a load change. | Addressed. Damped springs integrate pitch, roll and heave. |
| 22 | Wheel centres moved with body roll, making tyre contact visibly float or sink. | Addressed approximately. Four road samples drive wheel and brake-assembly travel. |
| 23 | The under-car contact patch tilted with the chassis, especially during combined braking and cornering. | Addressed. Its plane follows the road and vehicle heading. |
| 24 | Traffic wheels spun in the opposite direction from the forward rolling direction for their local axle orientation. | Addressed. Corrected the sign of axle rotation. |
| 25 | Pedestrians all faced the same route direction. Walking speed had little relation to limb cadence. | Addressed. Walkers have individual pace, travel direction and distance-based gait. |
| 26 | A pedestrian continued swinging both arms and legs at full pace as a car approached along the pavement. | Addressed. Nearby walkers slow and step outward when the car is approaching their path. |
| 27 | Open-route walkers could remain at an endpoint and keep walking in place. | Addressed. They reverse travel direction at the endpoint. |
| 28 | Animal translation used a fixed fraction of total route length per second. The same gait travelled much faster on a long highway. | Addressed. Animal travel uses metres per second and reverses on open routes. |
| 29 | Both signal heads faced the same way despite serving opposite approaches. | Addressed. Opposing heads face opposite traffic directions. |
| 30 | Shuttle pickup and drop-off were generated within through lanes, encouraging a stop in moving traffic. | Addressed on the four regional routes. The shuttle selects mapped curb stops or highway forecourt stops. |
| 31 | The seven-metre boarding radius could accept a car well away from a curb stop. | Addressed. Regional shuttle stops use a 2.6 m radius and still require a stationary dwell. |
| 32 | A vehicle could disintegrate immediately ahead of the driver without any impact sound. | Addressed. Speed-sensitive impact transients are softer inside the cabin and rate-limited during repeated contact. |
| 33 | Wet pavement, dry pavement and loose ground sounded identical under the tyres. | Addressed. Surface, speed and cabin position shape a shared filtered road-noise source. |
| 34 | Rain changed the road finish but left no visible wake behind moving player tyres. | Addressed. Rear contact patches emit short-lived spray, with dust on loose ground. |
| 35 | The monster follows the road through other agents and has no collision or avoidance behavior. | Open. Its visual presence currently exceeds its simulation. |
| 36 | Traffic does not plan lane changes around an obstruction. A blocked lane can stay blocked even with free space beside it. | Open. Safe merging requires looking behind as well as ahead. |
| 37 | Pedestrian avoidance cannot reserve a safe path around benches, shelters or other walkers. | Open. The new sidestep is a local response. |
| 38 | Debris interacts with the ground plane but passes through buildings, rails and other pieces. | Open. Limit any future secondary collision work to large, nearby fragments. |
| 39 | Destruction uses the same shard budget for a low-speed tap and a motorway collision. Detached wheels provide identity, but the body breakup reads similarly. | Open. The existing specification requires hundreds of pieces and an undamaged player car. |
| 40 | The shuttle marks boarding complete without a visible passenger entering or leaving. | Open. The mapped stops improve the driving task; boarding still needs an authored interaction. |
| 41 | Sprint gates accept arrival from any angle. Turning around and approaching the back of a gate scores normally. | Open. Directional crossing and readable gate orientation should ship together. |
| 42 | Precision stops score distance to a point. A sideways car can receive the same score as a neatly aligned one. | Open. Oriented parking zones would make the score reflect manoeuvring skill. |

### Presentation, progression and frame cost

| # | Finding and player consequence | Disposition |
|---|---|---|
| 43 | Asphalt had a uniform roughness setting across a whole road, making rain produce a broad, uniform sheen. | Addressed. A mipmapped roughness field varies the reflected light across the surface. |
| 44 | Streetlamps looked lit at night but left no local pools on the pavement. | Addressed. One instanced batch adds soft ground illumination. |
| 45 | Shadow projection followed every tiny movement of the player. Edges on stationary scenery could shimmer during travel. | Addressed. The sunlight projection snaps to shadow-map texels. |
| 46 | Clouds remained clustered around world origin while some routes extend many kilometres from it. | Addressed. The cloud field follows the driving neighbourhood. |
| 47 | Recognized rear-lamp materials could go dark when coasting at night. Braking was their only driving-specific emissive state. | Addressed. Running lights stay on in rain or darkness and brighten under braking. |
| 48 | Multiple facade texture clones were marked ready before the atlas image arrived. Chrome emitted texture-upload warnings during scene startup. | Addressed. The facade materials share the loaded atlas. |
| 49 | Resuming a drive could fetch and decode the engine recording again. | Addressed. Successful decoding is shared for the audio context lifetime. |
| 50 | Animated batching repeatedly traversed the same parent chains for individual visible mesh parts. | Addressed. Each dynamic part retains its owning actor. |
| 51 | Matrix and colour updates included the full instance capacity even when only a nearby subset affected the view. | Addressed. Upload ranges cover the active prefix. |
| 52 | Scenery collision scanned all registered buildings for a local footprint query. High-speed collision substeps multiplied that cost. | Addressed. Registered footprints are indexed in 48 m cells. |
| 53 | The activity HUD rewrote its objective even when the displayed string was identical. | Addressed. DOM text changes only when the message changes. |
| 54 | Day and night switch immediately. No dusk interval gives the eye time to read changing contrast or headlight reach. | Open. |
| 55 | The reflection environment comes from a sky and ground capture. Passing buildings do not travel through the paint reflection. | Open. A local probe budget and update policy would be needed. |
| 56 | The engine sample is shared across four very different powertrains. Speed and rev changes cannot supply their distinct timbres. | Open. Appropriate licensed recordings would materially improve identity. |
| 57 | Cabin and chase cameras have different views but no rain droplets or wiper sweep on the windshield. | Open. Wipers would need to match each model's glass and cockpit geometry. |
| 58 | Streets repeat facade crops across multiple buildings. At low driving speed this exposes the limited facade variation. | Open. |
| 59 | The map points toward an activity in a straight line, even when a median or a service road requires a detour. | Open. Navigation needs connectivity and permitted turns. |
| 60 | Fuel and parking are contextual interactions without persistent service markers on the minimap. A first-time driver has to discover them by proximity. | Open. |
| 61 | Session reset clears activity results. There is no personal best to give a second sprint a target. | Open. |
| 62 | Garage assembly is controlled by page scroll. With the parts fully separated there is no component-specific interaction or mechanical constraint. | Open. This is an exhibition view rather than a mechanical assembly simulation. |
| 63 | The seated inspection view sets the passenger eye by mirroring the driver's lateral offset. Model-specific passenger posture is only approximate. | Open. |
| 64 | The drive frame clamps elapsed time to 50 ms. Severe stalls slow simulation time and can affect timed runs across devices. | Open. Fixed simulation scheduling needs an explicit catch-up limit and a separate scoring clock. |
| 65 | One global set of instanced tree crowns spans a full route. A single visible part of that bound can keep a large forest batch drawable. | Open. Measure the GPU tradeoff before splitting foliage into cells. |

## Verification

- The Chrome desktop playthrough selected each car from the garage, scrolled through assembly, entered the driver and passenger inspection seats, entered driving, accelerated, braked, changed camera and weather, selected an activity, paused, resumed, reset and returned to the garage. Car and destination pairs were Ferrari/India, BMW/New York, Lamborghini/Japan and Bugatti/Germany. These are representative combinations across the whole flow.
- Chrome touch emulation exercised the Bugatti drive deep link, resume control and on-screen accelerator in landscape on all four legacy routes. Touch emulation does not measure thermal behavior or physical-device GPU limits.
- Automated checks cover all three activities through completion, station and parking interactions, vehicle breakup and respawn, regional geometry, a shallow scrape versus head-on contact, suspension settling, red-to-green traffic movement, shoulder rail/opening alignment and sustained slow frames.
- The human-facing sound mix still needs a listening pass on speakers and headphones. GPU and physics checks here do not establish console-level performance or real-car handling calibration.

### Animated instance submissions

A geometry-only comparison created each regional park, placed the player at its default spawn, stepped it once and summed the draw counts of dynamic instanced meshes. This measures submitted instances, not FPS. The baseline was the published source at `2909a29`.

| Region | Published main | Revised build |
|---|---:|---:|
| India | 2,048 | 1,439 |
| New York | 4,891 | 2,369 |
| Japan | 4,858 | 2,137 |
| Germany | 1,953 | 1,374 |
