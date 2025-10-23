Merged Bolt Map Project

What I did:
- Copied your main project into the merged project.
- Copied the entire map project into `map_src_from_mapproject` for reference.
- Created a combined React component at `src/components/CombinedMap.jsx` which uses Leaflet as a universal base.
- Merged dependencies from both package.json files into the project's package.json (added missing ones from the map project).
- Injected the CombinedMap into your main App file if an App file was found.

Notes / Next steps:
- You may need to install Leaflet if not already present: `npm install leaflet`
- If your original maps used Mapbox or Google Maps, adjust `CombinedMap.jsx` accordingly and add required tokens.
- Open the project in Bolt.new and run `npm install` then `npm run dev`.
