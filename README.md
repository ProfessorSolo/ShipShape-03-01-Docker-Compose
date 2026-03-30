# ShipShape: The Multi-Container Stack

Welcome to the bridge. This demo is the culmination of **Lesson 03**, where we move beyond single-vessel operations and coordinate a full multi-container deployment using **Docker Compose**.

By the time you finish this demo, you will have a Node.js API and a MongoDB database communicating securely across an internal virtual network, with persistent storage that survives container teardowns.

---

## 🏗 The Blueprints

### ⚙️ The `.env` File
Compose uses **variable interpolation** to keep our secrets out of the manifest. Before you set sail, you **must** create a `.env` file in this directory:

```env
MONGO_URI=mongodb://db_service:27017/portfolio
```

*Note: `db_service` is the name defined in our `compose.yaml`. Docker's internal DNS handles the routing.*

### 🛠 The `compose.yaml`
Our manifest coordinates two primary services:
1.  **`api_service`**: Our Node.js application, built from the local `Dockerfile`.
2.  **`db_service`**: A standard MongoDB 8.0 image, anchored by a named volume for persistence.

---

## 📦 Setting Sail: Launch & Control

Instead of juggling multiple `docker run` commands, we use the **Control Surface** of Docker Compose.

### 1. Launch the Stack
Bring the entire fleet to life in the background (Detached Mode):

```bash
docker compose up -d
```

### 2. Inspect the Fleet
Check the status of your containers to ensure they are `Running`:

```bash
docker compose ps
```

### 3. Tapping the Logs
If the API isn't responding, check the logs to confirm the database connection:

```bash
docker compose logs -f
```

---

## 💾 Seeding the Cargo

A database without data is just an empty hold. We use a two-stage process to seed MongoDB with the `projects.json` file.

### Step A: Load the File
Copy the seed data from your host machine into the running database container:

```bash
docker cp projects.json $(docker compose ps -q db_service):/projects.json
```

### Step B: Import to MongoDB
Run the `mongoimport` utility inside the container to populate the `portfolio` database:

```bash
docker compose exec db_service mongoimport \
  --db portfolio \
  --collection projects \
  --file /projects.json \
  --jsonArray
```

---

## ⚓️ Persistence & Teardown

### The Volume Anchor
In this demo, we use a named volume called `mongo_data`. This ensures that even if you destroy the containers, your seeded data remains securely anchored to your host storage.

### Standard Teardown
To stop and remove the containers and network while **preserving** your data:

```bash
docker compose down
```

### The Nuclear Reset
To remove the containers **and erase the volumes**, use the `-v` flag (use with caution!):

```bash
docker compose down -v
```

---

## 📁 Project Structure

```txt
.
├── .env               # (You create this) Local environment overrides
├── compose.yaml       # The manifest coordinating the stack
├── Dockerfile         # Blueprint for the API image
├── projects.json      # Seed data for MongoDB
├── server.js          # The Node.js API logic
└── package.json       # Node dependencies
```

---

## License

**ShipShape Learner License 1.0 (ShipShape-LEARN-1.0)**  
See the [LICENSE](LICENSE) file for authorized use conditions.
