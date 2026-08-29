# Patna Metro Route Finder 🚇

An intelligent metro route planning and commuter experience for the Patna Metro network, built around a Java-first route engine and a modern React user interface.

## 👨‍💻 Developed By
**Pragya Himanshu**  
B.Tech CSE Final Year Project

---

## 🎯 Project Overview
This project is designed to help commuters plan a metro journey across Patna with:

- shortest-route and fastest-route suggestions
- station-to-station journey planning
- fare estimation and route summary
- interactive metro network visualization
- premium metro-style web experience
- Java-backed route logic and data consistency

The Java implementation remains the source of truth for business logic, while the frontend provides the interactive user experience.

---

## ✨ Key Features
- ✅ Full Patna Metro station network support
- ✅ Route calculation using Java graph logic and shortest-path processing
- ✅ Fare estimation with commuter-friendly output
- ✅ Source and destination station selection from the complete Java station list
- ✅ Route matching with the actual calculated path
- ✅ Interactive metro journey UI
- ✅ Modern black-and-white premium metro design
- ✅ Multiple service screens such as planner, stations, fare, and map views
- ✅ Support for city-style commuter experience and route intelligence

---

## 🏗️ Architecture

### Java Backend / Core Logic
- `PatnaMetro.java` – core station graph, edges, route logic, fare logic, and metro data model
- `backend/MetroApiServer.java` – Java HTTP API for stations, routes, fare, and network data
- `PatnaMetroVoiceApp.java` – voice-enabled Java extension / assistant-flow file

### Frontend
- `frontend/` – React + Vite frontend application
- `patna-metro-web/` – current web app implementation used for route planner experience

---

## 🛠️ Technologies Used
- Java
- Dijkstra-based graph algorithm
- Java HTTP server / backend API
- React
- Vite
- JavaScript / JSX
- CSS for premium metro styling

---

## 🚀 How to Run

### 1) Start the Java backend
```bash
cd "D:\android\Projects\tcs nQQt\PatnaMetroApp"
javac -d . PatnaMetro.java .\backend\MetroApiServer.java
java -cp . MetroApiServer
```

### 2) Start the frontend
If using the React app in `frontend`:
```bash
cd "D:\android\Projects\tcs nQQt\PatnaMetroApp\frontend"
npm install
npm run dev -- --host 0.0.0.0
```

If using the current web app in `patna-metro-web`:
```bash
cd "D:\android\Projects\tcs nQQt\PatnaMetroApp\patna-metro-web"
npm install
npm run dev -- --host 0.0.0.0
```

Then open the local URL shown by Vite, usually:
```text
http://localhost:5173
```

---

## 📂 Main Project Files
- `PatnaMetro.java` – Java route engine and metro network logic
- `PatnaMetroVoiceApp.java` – voice assistant or CLI extension
- `backend/MetroApiServer.java` – API layer to serve route data
- `frontend/` – React frontend app
- `patna-metro-web/` – polished web experience with route planner UI

---

## 📌 Notes
- The Java route engine is the authoritative source for network and route calculation.
- The web frontend is built to consume this data and present it in a commercial metro-app experience.
- The project is designed to feel like a real Patna Metro commuter product rather than a static prototype.

---

## 🚀 Final Statement

Patna Metro Route Finder transforms a Java-based metro routing engine into a complete, modern commuter experience by combining **graph-based route intelligence, Dijkstra shortest-path processing, fare estimation, API-driven backend architecture, and a premium React frontend**.
