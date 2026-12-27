# Wildlife Nexus — Backend Setup & Frontend Integration Guide

A complete, step-by-step guide to building the **Wildlife Nexus** backend (**Guardians of Wildlife** requirements) separately using **Node.js, Express.js, MongoDB (Mongoose), Swagger, Winston logging, express-validator, Multer, and Jest + Supertest**, and then connecting it to the existing React frontend in `e:\Wildlife-Nexus`.

---

## Table of Contents

1. [Requirements Checklist](#1-requirements-checklist)
2. [Frontend Audit: Fields & Mismatches to Align](#2-frontend-audit-fields--mismatches-to-align)
3. [Project Setup & Folder Structure](#3-project-setup--folder-structure)
4. [Environment Variables & `.gitignore`](#4-environment-variables--gitignore)
5. [Core Files (`logger.js`, `db.js`, `swagger.js`)](#5-core-files-loggerjs-dbjs-swaggerjs)
6. [Mongoose Models (`src/models/`)](#6-mongoose-models-srcmodels)
7. [Middleware & Validators (`src/middleware/`, `src/validators/`)](#7-middleware--validators-srcmiddleware-srcvalidators)
8. [Controllers (`src/controllers/`)](#8-controllers-srccontrollers)
9. [Routes with Swagger Docs (`src/routes/`)](#9-routes-with-swagger-docs-srcroutes)
10. [`app.js` and `index.js` (Strict Separation)](#10-appjs-and-indexjs-strict-separation)
11. [Seeding MongoDB (`src/seed/seed.js`)](#11-seeding-mongodb-srcseedseedjs)
12. [Automated Testing (`tests/api.test.js`)](#12-automated-testing-testsapitestjs)
13. [Running & Verifying the Backend](#13-running--verifying-the-backend)
14. [Connecting the Frontend (`e:\Wildlife-Nexus`)](#14-connecting-the-frontend-ewildlife-nexus)
15. [Phase 2 (Optional): Migrating Remaining Endpoints](#15-phase-2-optional-migrating-remaining-endpoints)
16. [Backend `README.md` Template](#16-backend-readmemd-template)

---

## 1. Requirements Checklist

- **Project name:** Keep the same name as Module-3 (`Wildlife-Nexus` / `Wildlife-Nexus-Backend`).
- **Stack:** Node.js, Express.js, MongoDB (with Mongoose).
- **Architecture rule:**
  - **DO NOT** connect to MongoDB or call `app.listen()` inside `app.js`.
  - `app.js` handles **only** middleware, routes, Swagger docs, request/response, and error handling.
  - `index.js` loads `.env`, connects to MongoDB, and starts the server.
- **Required API Endpoints:**

| Method | Exact URL | Expected Response |
|---|---|---|
| `GET` | `http://localhost:3000/wildlife` | Array of wildlife animal objects |
| `POST` | `http://localhost:3000/jointeam` | `"{name}, thank you for showing interest in joining"` |
| `GET` | `http://localhost:3000/programs` | Array of government program objects |
| `GET` | `http://localhost:3000/programs/:id` | Single requested program object |
| `POST` | `http://localhost:3000/contactus` | `"{name}, out team will get back to you within 24 hrs."` *(see note below)* |
| `DELETE` | `http://localhost:3000/program/:id` | `"{Program} deleted Successfully"` *(note: **singular** `/program/:id`)* |

> **Note on `"out team"`:** The guideline text contains a typo (`"out team"` instead of `"our team"`). If an automated grader checks exact text, keep `"out team"` verbatim; otherwise update it to `"our team"`.

- **Dev Requirements:**
  - Clean separation of routes, controllers, and schemas.
  - Swagger API documentation (`https://swagger.io/` → `http://localhost:3000/api-docs`).
  - Request validation and thorough testing.
  - Descriptive logging across startup, DB, HTTP requests, CRUD operations, and errors.

---

## 2. Frontend Audit: Fields & Mismatches to Align

Reviewing the current frontend in `e:\Wildlife-Nexus` revealed these exact details:

| Frontend File | Current Behavior | Backend Alignment Needed |
|---|---|---|
| `src/redux/action/action.js` | Fetches from `sheet2api.com` hardcoded URLs | Switch `FetchWildlifeData` → `/wildlife` and `FetchProgramData` → `/programs` using `VITE_API_BASE_URL` |
| `src/Pages/Wildlife.jsx` | Reads `id`, `name`, `species`, `habitat`, `diet`, `status`, `lifespan`, `weight`, `height`, `speed`, `imageUrl`. Status filter: `Endangered`, `Vulnerable`, `Least Concern`, `Near Threatened` | Match these exact field names + enum values in `Wildlife` schema |
| `src/Pages/Program.jsx` & `src/Pages/ProgramDetails.jsx` | Reads `id`, `programName`, `country`, `govermentAgency` *(missing `n`!)*, `description`, `objectivesAndGoals`, `yearLaunched`, `currentStatus`, `funding`, `duration`, `targetSpecies`, `imageUrl` | Keep `govermentAgency` in schema so frontend works without breaking (or rename both together) |
| `src/Pages/ProgramDetails.jsx` | Looks up program locally from Redux (`ProgramData.find(...)`) instead of hitting an API | Update to fetch `GET /programs/:id` when loading a detail page directly |
| `src/Pages/JoinTeam.jsx` | `onSubmit` uses `setTimeout` + toast. Sends `firstName`, `lastName`, `email`, `contactNumber: [primary, secondary]`, `country`, `document` (File), `message`, `terms` | Use `FormData` + `multer` (`multipart/form-data`). Build `name` from `firstName` + `lastName` (also accept `name` fallback for Postman/Swagger tests) |
| `src/Pages/ContactUs.jsx` | `onSubmit` uses `setTimeout` + toast. Sends `firstName`, `lastName`, `email`, `contactNumber` (7–15 digits), `message`, `terms` | Call `axios.post('/contactus', values)`. Build `name` from `firstName` + `lastName` (also accept `name` fallback) |
| `id` vs MongoDB `_id` | Frontend uses `item.id` as React `key` and `/programs/${data.id}` | Add a Mongoose `toJSON` transform that exposes `id` (from `_id`) and removes `__v` |
| `src/__tests__/ContactUs.test.jsx` | Expects toast text `/Form submitted successfully/i` | Update test to mock `axios.post` and assert the backend response string |
| Other `sheet2api.com` calls | `BlogData`, `GovProgram` (initiatives carousel), and `TeamData` | Not part of the 6 required APIs; migrate later in [Phase 2](#15-phase-2-optional-migrating-remaining-endpoints) |

---

## 3. Project Setup & Folder Structure

### 3.1 Create the separate folder & initialize npm

```powershell
mkdir e:\Wildlife-Nexus-Backend
cd e:\Wildlife-Nexus-Backend
npm init -y
```

### 3.2 Install dependencies

```powershell
# Runtime dependencies
npm install express mongoose dotenv cors helmet morgan winston express-validator multer swagger-ui-express swagger-jsdoc

# Development & testing dependencies
npm install -D nodemon jest supertest mongodb-memory-server
```

### 3.3 Update `package.json` scripts

Keep CommonJS (do **not** add `"type": "module"`) so Jest works out of the box with zero extra config:

```json
{
  "name": "wildlife-nexus-backend",
  "version": "1.0.0",
  "description": "Backend API for Wildlife Nexus (Guardians of Wildlife)",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "seed": "node src/seed/seed.js",
    "test": "jest --runInBand --detectOpenHandles"
  }
}
```

### 3.4 Folder structure

```text
e:\Wildlife-Nexus-Backend\
├── app.js                          # Express app ONLY (no DB connect, no listen)
├── index.js                        # Loads .env, connects DB, starts server
├── package.json
├── .env                            # Local secrets (gitignored)
├── .env.example                    # Template committed to Git
├── .gitignore
├── README.md
├── uploads/                        # Uploaded verification docs (gitignored)
├── logs/                           # Winston log files (gitignored)
├── src/
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   ├── logger.js               # Winston logger
│   │   └── swagger.js              # OpenAPI 3.0 config
│   ├── models/
│   │   ├── Wildlife.js
│   │   ├── Program.js
│   │   ├── JoinTeam.js
│   │   └── ContactUs.js
│   ├── middleware/
│   │   ├── errorHandler.js         # 404 + global error handler
│   │   ├── upload.js               # Multer config for Join Team doc upload
│   │   └── validate.js             # express-validator error formatter
│   ├── validators/
│   │   └── requestValidators.js    # Validation rules for all routes
│   ├── controllers/
│   │   ├── wildlifeController.js
│   │   ├── programController.js
│   │   ├── joinTeamController.js
│   │   └── contactUsController.js
│   ├── routes/
│   │   ├── wildlifeRoutes.js
│   │   ├── programRoutes.js
│   │   ├── joinTeamRoutes.js
│   │   └── contactUsRoutes.js
│   └── seed/
│       └── seed.js                 # Initial Wildlife & Program seed data
└── tests/
    └── api.test.js                 # Jest + Supertest integration tests
```

---

## 4. Environment Variables & `.gitignore`

### `.env.example`

```env
PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/wildlife-nexus
CORS_ORIGIN=http://localhost:5173
LOG_LEVEL=info
```

Copy `.env.example` to `.env` and update `MONGO_URI` (use your local MongoDB URI or a free MongoDB Atlas connection string):

```powershell
Copy-Item .env.example .env
```

### `.gitignore`

```gitignore
node_modules/
.env
logs/
uploads/*
!uploads/.gitkeep
coverage/
.DS_Store
```

---

## 5. Core Files (`logger.js`, `db.js`, `swagger.js`)

### `src/config/logger.js`

```javascript
const path = require("path");
const fs = require("fs");
const { createLogger, format, transports } = require("winston");

const logDir = path.join(process.cwd(), "logs");
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

const logFormat = format.combine(
  format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  format.errors({ stack: true }),
  format.printf(({ timestamp, level, message, stack }) => {
    return stack
      ? `[${timestamp}] ${level.toUpperCase()}: ${message}\n${stack}`
      : `[${timestamp}] ${level.toUpperCase()}: ${message}`;
  })
);

const logger = createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: logFormat,
  transports: [
    new transports.Console({
      silent: process.env.NODE_ENV === "test",
    }),
    new transports.File({
      filename: path.join(logDir, "error.log"),
      level: "error",
      silent: process.env.NODE_ENV === "test",
    }),
    new transports.File({
      filename: path.join(logDir, "combined.log"),
      silent: process.env.NODE_ENV === "test",
    }),
  ],
});

// Bridge stream for Morgan HTTP request logging
logger.stream = {
  write: (message) => logger.info(message.trim()),
};

module.exports = logger;
```

### `src/config/db.js`

```javascript
const mongoose = require("mongoose");
const logger = require("./logger");

async function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) {
    throw new Error("MONGO_URI is not defined in environment variables.");
  }

  mongoose.connection.on("disconnected", () => {
    logger.warn("MongoDB disconnected.");
  });

  mongoose.connection.on("error", (err) => {
    logger.error("MongoDB connection error:", err);
  });

  const conn = await mongoose.connect(uri);
  logger.info(
    `MongoDB connected successfully: ${conn.connection.host}/${conn.connection.name}`
  );
  return conn;
}

module.exports = connectDB;
```

### `src/config/swagger.js`

```javascript
const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Wildlife Nexus API (Guardians of Wildlife)",
      version: "1.0.0",
      description:
        "REST API for the Wildlife Nexus conservation platform built with Node.js, Express, and MongoDB.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local development server",
      },
    ],
    components: {
      schemas: {
        Wildlife: {
          type: "object",
          properties: {
            id: { type: "string", example: "676f1234abcd5678ef901234" },
            name: { type: "string", example: "African Elephant" },
            species: { type: "string", example: "Loxodonta africana" },
            habitat: { type: "string", example: "Savanna" },
            diet: { type: "string", example: "Herbivore" },
            status: {
              type: "string",
              enum: [
                "Endangered",
                "Vulnerable",
                "Least Concern",
                "Near Threatened",
              ],
              example: "Vulnerable",
            },
            lifespan: { type: "number", example: 60 },
            weight: { type: "number", example: 6000 },
            height: { type: "number", example: 3.2 },
            speed: { type: "number", example: 40 },
            imageUrl: {
              type: "string",
              example: "https://example.com/elephant.jpg",
            },
          },
        },
        Program: {
          type: "object",
          properties: {
            id: { type: "string", example: "676f1234abcd5678ef905678" },
            programName: { type: "string", example: "Project Tiger" },
            country: { type: "string", example: "India" },
            govermentAgency: {
              type: "string",
              example: "Ministry of Environment, Forest and Climate Change",
            },
            description: {
              type: "string",
              example:
                "Project Tiger was launched in 1973 to conserve Bengal tigers.",
            },
            objectivesAndGoals: {
              type: "string",
              example: "Stabilize and increase tiger populations.",
            },
            yearLaunched: { type: "number", example: 1973 },
            currentStatus: { type: "string", example: "Ongoing, successful" },
            funding: { type: "string", example: "50 million" },
            duration: { type: "string", example: "Ongoing" },
            targetSpecies: {
              type: "string",
              example: "Bengal Tiger, Indochinese Tiger",
            },
            imageUrl: {
              type: "string",
              example: "https://example.com/tiger.jpg",
            },
          },
        },
        ContactUsRequest: {
          type: "object",
          required: [
            "firstName",
            "lastName",
            "email",
            "contactNumber",
            "message",
            "terms",
          ],
          properties: {
            firstName: { type: "string", example: "Asha" },
            lastName: { type: "string", example: "Rao" },
            email: { type: "string", example: "asha@example.com" },
            contactNumber: { type: "string", example: "9876543210" },
            message: {
              type: "string",
              example: "I would like to know more about volunteering.",
            },
            terms: { type: "boolean", example: true },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            error: { type: "string", example: "Validation failed" },
            details: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: { type: "string" },
                  message: { type: "string" },
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

module.exports = swaggerJsdoc(options);
```

---

## 6. Mongoose Models (`src/models/`)

Each model uses a shared `toJSON` transform so MongoDB's `_id` is serialized as `id` (matching what your frontend reads).

### `src/models/Wildlife.js`

```javascript
const mongoose = require("mongoose");

const wildlifeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    species: { type: String, required: true, trim: true },
    habitat: { type: String, required: true, trim: true },
    diet: { type: String, required: true, trim: true },
    status: {
      type: String,
      required: true,
      enum: ["Endangered", "Vulnerable", "Least Concern", "Near Threatened"],
    },
    lifespan: { type: Number, required: true, min: 0 },
    weight: { type: Number, required: true, min: 0 },
    height: { type: Number, required: true, min: 0 },
    speed: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
      },
    },
  }
);

module.exports = mongoose.model("Wildlife", wildlifeSchema);
```

### `src/models/Program.js`

```javascript
const mongoose = require("mongoose");

const programSchema = new mongoose.Schema(
  {
    programName: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    // Matches exact property name read by ProgramDetails.jsx
    govermentAgency: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    objectivesAndGoals: { type: String, required: true, trim: true },
    yearLaunched: { type: Number, required: true },
    currentStatus: { type: String, required: true, trim: true },
    funding: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    targetSpecies: { type: String, required: true, trim: true },
    imageUrl: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
      },
    },
  }
);

module.exports = mongoose.model("Program", programSchema);
```

### `src/models/JoinTeam.js`

```javascript
const mongoose = require("mongoose");

const joinTeamSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    contactNumber: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length >= 1 && /^\d{10}$/.test(arr[0]),
        message: "Primary contact number must be exactly 10 digits.",
      },
    },
    country: { type: String, required: true, trim: true },
    documentPath: { type: String, default: null },
    documentOriginalName: { type: String, default: null },
    message: { type: String, required: true, trim: true },
    terms: {
      type: Boolean,
      required: true,
      validate: {
        validator: (v) => v === true,
        message: "Terms and conditions must be accepted.",
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
      },
    },
  }
);

module.exports = mongoose.model("JoinTeam", joinTeamSchema);
```

### `src/models/ContactUs.js`

```javascript
const mongoose = require("mongoose");

const contactUsSchema = new mongoose.Schema(
  {
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    contactNumber: {
      type: String,
      required: true,
      match: [/^\d{7,15}$/, "Enter a valid phone number (7-15 digits)."],
    },
    message: { type: String, required: true, trim: true },
    terms: {
      type: Boolean,
      required: true,
      validate: {
        validator: (v) => v === true,
        message: "Terms and conditions must be accepted.",
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
      },
    },
  }
);

module.exports = mongoose.model("ContactUs", contactUsSchema);
```

---

## 7. Middleware & Validators (`src/middleware/`, `src/validators/`)

### `src/middleware/upload.js`

Accepts `.pdf`, `.jpg`, `.jpeg`, `.png`, `.webp` up to 5 MB (matches `JoinTeam.jsx`).

```javascript
const path = require("path");
const fs = require("fs");
const multer = require("multer");

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const ALLOWED_MIME = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
]);

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const safeExt = path.extname(file.originalname).toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `doc-${unique}${safeExt}`);
  },
});

const fileFilter = (_, file, cb) => {
  if (ALLOWED_MIME.has(file.mimetype)) {
    cb(null, true);
  } else {
    const err = new Error(
      "Unsupported file type. Allowed types: PDF, JPG, JPEG, PNG, WEBP."
    );
    err.statusCode = 400;
    cb(err, false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 },
});

module.exports = upload;
```

### `src/middleware/validate.js`

```javascript
const { validationResult } = require("express-validator");
const logger = require("../config/logger");

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const details = errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    }));
    logger.warn(
      `Validation failed on ${req.method} ${req.originalUrl}: ${JSON.stringify(details)}`
    );
    return res.status(400).json({
      error: "Validation failed",
      details,
    });
  }
  next();
}

module.exports = validate;
```

### `src/middleware/errorHandler.js`

```javascript
const logger = require("../config/logger");

function notFoundHandler(req, res) {
  logger.warn(`Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    error: `Route ${req.method} ${req.originalUrl} not found`,
  });
}

function errorHandler(err, req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle Multer file-size error cleanly
  if (err.code === "LIMIT_FILE_SIZE") {
    statusCode = 400;
    message = "Uploaded file exceeds the 5 MB size limit.";
  }

  // Handle Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  // Handle invalid ObjectId cast error
  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  logger.error(
    `${statusCode} - ${req.method} ${req.originalUrl} - ${message}`,
    err
  );

  res.status(statusCode).json({
    error: message,
  });
}

module.exports = { notFoundHandler, errorHandler };
```

### `src/validators/requestValidators.js`

Handles both `firstName` + `lastName` (from your React forms) and a single `name` (if tested directly via Swagger/Postman), and handles boolean strings (`"true"`) coming from `multipart/form-data`.

```javascript
const { body, param } = require("express-validator");
const mongoose = require("mongoose");

const programIdValidator = [
  param("id").custom((value) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      throw new Error("Invalid program ID format");
    }
    return true;
  }),
];

const joinTeamValidator = [
  body().custom((_, { req }) => {
    const hasFullName = req.body.name && req.body.name.trim();
    const hasFirstLast =
      req.body.firstName &&
      req.body.firstName.trim() &&
      req.body.lastName &&
      req.body.lastName.trim();
    if (!hasFullName && !hasFirstLast) {
      throw new Error("Provide either 'name' or both 'firstName' and 'lastName'.");
    }
    return true;
  }),
  body("email").isEmail().withMessage("Please enter a valid email address."),
  body("country").trim().notEmpty().withMessage("Country is required."),
  body("message").trim().notEmpty().withMessage("Message is required."),
  body("terms")
    .custom((value) => value === true || value === "true")
    .withMessage("You must accept the terms and conditions."),
  body("contactNumber").custom((value, { req }) => {
    // Support JSON array OR multipart form fields contactNumber[0], contactNumber[1]
    const raw =
      value ??
      [req.body["contactNumber[0]"], req.body["contactNumber[1]"]].filter(
        Boolean
      );
    const numbers = Array.isArray(raw) ? raw : [raw];
    const primary = numbers[0] ? String(numbers[0]).trim() : "";
    const secondary = numbers[1] ? String(numbers[1]).trim() : "";

    if (!/^\d{10}$/.test(primary)) {
      throw new Error("Primary contact number must be exactly 10 digits.");
    }
    if (secondary && !/^\d{10}$/.test(secondary)) {
      throw new Error("Alternate contact number must be exactly 10 digits.");
    }
    return true;
  }),
];

const contactUsValidator = [
  body().custom((_, { req }) => {
    const hasFullName = req.body.name && req.body.name.trim();
    const hasFirstLast =
      req.body.firstName &&
      req.body.firstName.trim() &&
      req.body.lastName &&
      req.body.lastName.trim();
    if (!hasFullName && !hasFirstLast) {
      throw new Error("Provide either 'name' or both 'firstName' and 'lastName'.");
    }
    return true;
  }),
  body("email").isEmail().withMessage("Please enter a valid email address."),
  body("contactNumber")
    .trim()
    .matches(/^\d{7,15}$/)
    .withMessage("Contact number must be 7 to 15 digits."),
  body("message").trim().notEmpty().withMessage("Message is required."),
  body("terms")
    .custom((value) => value === true || value === "true")
    .withMessage("You must accept the terms and conditions."),
];

module.exports = {
  programIdValidator,
  joinTeamValidator,
  contactUsValidator,
};
```

---

## 8. Controllers (`src/controllers/`)

### `src/controllers/wildlifeController.js`

```javascript
const Wildlife = require("../models/Wildlife");
const logger = require("../config/logger");

async function getAllWildlife(req, res, next) {
  try {
    const filter = {};
    if (req.query.name) {
      filter.name = { $regex: req.query.name.trim(), $options: "i" };
    }
    if (req.query.status) {
      filter.status = req.query.status.trim();
    }

    const animals = await Wildlife.find(filter).sort({ name: 1 });
    logger.info(
      `Fetched ${animals.length} wildlife record(s) (filters: ${JSON.stringify(filter)})`
    );
    return res.status(200).json(animals);
  } catch (err) {
    next(err);
  }
}

module.exports = { getAllWildlife };
```

### `src/controllers/programController.js`

```javascript
const Program = require("../models/Program");
const logger = require("../config/logger");

async function getAllPrograms(req, res, next) {
  try {
    const programs = await Program.find().sort({ yearLaunched: 1 });
    logger.info(`Fetched ${programs.length} government program(s)`);
    return res.status(200).json(programs);
  } catch (err) {
    next(err);
  }
}

async function getProgramById(req, res, next) {
  try {
    const { id } = req.params;
    const program = await Program.findById(id);

    if (!program) {
      logger.warn(`Program not found for id: ${id}`);
      return res.status(404).json({ error: "Program not found" });
    }

    logger.info(`Fetched program '${program.programName}' (id: ${id})`);
    return res.status(200).json(program);
  } catch (err) {
    next(err);
  }
}

async function deleteProgramById(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Program.findByIdAndDelete(id);

    if (!deleted) {
      logger.warn(`Cannot delete — program not found for id: ${id}`);
      return res.status(404).json({ error: "Program not found" });
    }

    const message = `${deleted.programName} deleted Successfully`;
    logger.info(`Deleted program '${deleted.programName}' (id: ${id})`);
    return res.status(200).send(message);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllPrograms,
  getProgramById,
  deleteProgramById,
};
```

### `src/controllers/joinTeamController.js`

```javascript
const JoinTeam = require("../models/JoinTeam");
const logger = require("../config/logger");

async function submitJoinTeam(req, res, next) {
  try {
    const firstName = req.body.firstName?.trim() || "";
    const lastName = req.body.lastName?.trim() || "";
    const name = (req.body.name?.trim() || `${firstName} ${lastName}`).trim();

    const rawPhones =
      req.body.contactNumber ??
      [req.body["contactNumber[0]"], req.body["contactNumber[1]"]].filter(
        Boolean
      );
    const contactNumber = (Array.isArray(rawPhones) ? rawPhones : [rawPhones])
      .map((n) => String(n).trim())
      .filter(Boolean);

    const terms = req.body.terms === true || req.body.terms === "true";

    const application = await JoinTeam.create({
      firstName,
      lastName,
      name,
      email: req.body.email.trim(),
      contactNumber,
      country: req.body.country.trim(),
      documentPath: req.file ? `/uploads/${req.file.filename}` : null,
      documentOriginalName: req.file ? req.file.originalname : null,
      message: req.body.message.trim(),
      terms,
    });

    logger.info(
      `New Join Team application received from '${name}' (${application.email}, id: ${application.id})`
    );
    return res
      .status(201)
      .send(`${name}, thank you for showing interest in joining`);
  } catch (err) {
    next(err);
  }
}

module.exports = { submitJoinTeam };
```

### `src/controllers/contactUsController.js`

```javascript
const ContactUs = require("../models/ContactUs");
const logger = require("../config/logger");

async function submitContactUs(req, res, next) {
  try {
    const firstName = req.body.firstName?.trim() || "";
    const lastName = req.body.lastName?.trim() || "";
    const name = (req.body.name?.trim() || `${firstName} ${lastName}`).trim();
    const terms = req.body.terms === true || req.body.terms === "true";

    const inquiry = await ContactUs.create({
      firstName,
      lastName,
      name,
      email: req.body.email.trim(),
      contactNumber: String(req.body.contactNumber).trim(),
      message: req.body.message.trim(),
      terms,
    });

    logger.info(
      `New Contact Us inquiry received from '${name}' (${inquiry.email}, id: ${inquiry.id})`
    );
    // Matches requirement text verbatim. Change "out team" -> "our team" if desired.
    return res
      .status(201)
      .send(`${name}, out team will get back to you within 24 hrs.`);
  } catch (err) {
    next(err);
  }
}

module.exports = { submitContactUs };
```

---

## 9. Routes with Swagger Docs (`src/routes/`)

### `src/routes/wildlifeRoutes.js`

```javascript
const express = require("express");
const { getAllWildlife } = require("../controllers/wildlifeController");

const router = express.Router();

/**
 * @openapi
 * /wildlife:
 *   get:
 *     summary: Get all wildlife animals
 *     tags: [Wildlife]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Optional case-insensitive name search
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Endangered, Vulnerable, Least Concern, Near Threatened]
 *         description: Optional conservation status filter
 *     responses:
 *       200:
 *         description: Array of wildlife animal objects
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Wildlife'
 *       500:
 *         description: Internal server error
 */
router.get("/wildlife", getAllWildlife);

module.exports = router;
```

### `src/routes/programRoutes.js`

Notice both `/programs` (plural) and `DELETE /program/:id` (singular) are defined exactly as specified in the requirements.

```javascript
const express = require("express");
const {
  getAllPrograms,
  getProgramById,
  deleteProgramById,
} = require("../controllers/programController");
const { programIdValidator } = require("../validators/requestValidators");
const validate = require("../middleware/validate");

const router = express.Router();

/**
 * @openapi
 * /programs:
 *   get:
 *     summary: Get all government wildlife programs
 *     tags: [Programs]
 *     responses:
 *       200:
 *         description: Array of government program objects
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Program'
 */
router.get("/programs", getAllPrograms);

/**
 * @openapi
 * /programs/{id}:
 *   get:
 *     summary: Get a specific government program by ID
 *     tags: [Programs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the program
 *     responses:
 *       200:
 *         description: Requested program object
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Program'
 *       400:
 *         description: Invalid program ID format
 *       404:
 *         description: Program not found
 */
router.get("/programs/:id", programIdValidator, validate, getProgramById);

/**
 * @openapi
 * /program/{id}:
 *   delete:
 *     summary: Delete an existing government program by ID (Backend only)
 *     tags: [Programs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the program
 *     responses:
 *       200:
 *         description: Program deleted message
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: Project Tiger deleted Successfully
 *       400:
 *         description: Invalid program ID format
 *       404:
 *         description: Program not found
 */
router.delete("/program/:id", programIdValidator, validate, deleteProgramById);

module.exports = router;
```

### `src/routes/joinTeamRoutes.js`

```javascript
const express = require("express");
const { submitJoinTeam } = require("../controllers/joinTeamController");
const upload = require("../middleware/upload");
const { joinTeamValidator } = require("../validators/requestValidators");
const validate = require("../middleware/validate");

const router = express.Router();

/**
 * @openapi
 * /jointeam:
 *   post:
 *     summary: Submit a "Join Our Team" volunteer application
 *     tags: [Forms]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [firstName, lastName, email, contactNumber, country, message, terms]
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Asha
 *               lastName:
 *                 type: string
 *                 example: Rao
 *               email:
 *                 type: string
 *                 example: asha@example.com
 *               contactNumber:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["9876543210"]
 *               country:
 *                 type: string
 *                 example: India
 *               document:
 *                 type: string
 *                 format: binary
 *               message:
 *                 type: string
 *                 example: Excited to help conserve wildlife!
 *               terms:
 *                 type: boolean
 *                 example: true
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstName, lastName, email, contactNumber, country, message, terms]
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Asha
 *               lastName:
 *                 type: string
 *                 example: Rao
 *               email:
 *                 type: string
 *                 example: asha@example.com
 *               contactNumber:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["9876543210"]
 *               country:
 *                 type: string
 *                 example: India
 *               message:
 *                 type: string
 *                 example: Excited to help conserve wildlife!
 *               terms:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Application submitted successfully
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: Asha Rao, thank you for showing interest in joining
 *       400:
 *         description: Validation or file upload error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post(
  "/jointeam",
  upload.single("document"),
  joinTeamValidator,
  validate,
  submitJoinTeam
);

module.exports = router;
```

### `src/routes/contactUsRoutes.js`

```javascript
const express = require("express");
const { submitContactUs } = require("../controllers/contactUsController");
const { contactUsValidator } = require("../validators/requestValidators");
const validate = require("../middleware/validate");

const router = express.Router();

/**
 * @openapi
 * /contactus:
 *   post:
 *     summary: Submit a "Contact Us" inquiry
 *     tags: [Forms]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContactUsRequest'
 *     responses:
 *       201:
 *         description: Inquiry submitted successfully
 *         content:
 *           text/plain:
 *             schema:
 *               type: string
 *               example: Asha Rao, out team will get back to you within 24 hrs.
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/contactus", contactUsValidator, validate, submitContactUs);

module.exports = router;
```

---

## 10. `app.js` and `index.js` (Strict Separation)

### `app.js` — Request/Response Handling ONLY

> No `mongoose.connect()` and no `app.listen()` in this file.

```javascript
const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");

const logger = require("./src/config/logger");
const swaggerSpec = require("./src/config/swagger");
const wildlifeRoutes = require("./src/routes/wildlifeRoutes");
const programRoutes = require("./src/routes/programRoutes");
const joinTeamRoutes = require("./src/routes/joinTeamRoutes");
const contactUsRoutes = require("./src/routes/contactUsRoutes");
const {
  notFoundHandler,
  errorHandler,
} = require("./src/middleware/errorHandler");

const app = express();

// Security & CORS
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "OPTIONS"],
  })
);

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP request logging
app.use(morgan("combined", { stream: logger.stream }));

// Serve uploaded verification documents (restrict in production behind auth)
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// Health check
app.get("/health", (_, res) => {
  res.status(200).json({ status: "ok", service: "wildlife-nexus-backend" });
});

// Swagger API Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use("/", wildlifeRoutes);
app.use("/", programRoutes);
app.use("/", joinTeamRoutes);
app.use("/", contactUsRoutes);

// 404 & global error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
```

### `index.js` — Connect to DB & Start Server

```javascript
require("dotenv").config();

const app = require("./app");
const connectDB = require("./src/config/db");
const logger = require("./src/config/logger");

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      logger.info(`Wildlife Nexus backend running at http://localhost:${PORT}`);
      logger.info(`Swagger docs available at http://localhost:${PORT}/api-docs`);
    });
  } catch (err) {
    logger.error("Failed to start server:", err);
    process.exit(1);
  }
}

startServer();
```

---

## 11. Seeding MongoDB (`src/seed/seed.js`)

Grab your real arrays once from your existing `sheet2api.com` URLs (open them in a browser and copy the JSON):
- Wildlife: `https://sheet2api.com/v1/LZ3hk9ALR3i2/animal`
- Programs: `https://sheet2api.com/v1/FQT6wK8QRCyE/program`

Then save this starter seed script and paste your full arrays inside `wildlifeSeed` and `programSeed`:

```javascript
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const logger = require("../config/logger");
const Wildlife = require("../models/Wildlife");
const Program = require("../models/Program");

const wildlifeSeed = [
  {
    name: "African Elephant",
    species: "Loxodonta africana",
    habitat: "Savanna",
    diet: "Herbivore",
    status: "Vulnerable",
    lifespan: 60,
    weight: 6000,
    height: 3.2,
    speed: 40,
    imageUrl: "https://example.com/elephant.jpg",
  },
  // TODO: Paste remaining wildlife items from sheet2api.com (omit `id`)
];

const programSeed = [
  {
    programName: "Project Tiger",
    country: "India",
    govermentAgency: "Ministry of Environment, Forest and Climate Change",
    description:
      "Project Tiger was launched in 1973 to conserve Bengal tigers.",
    objectivesAndGoals: "Stabilize and increase tiger populations.",
    yearLaunched: 1973,
    currentStatus: "Ongoing, successful",
    funding: "50 million",
    duration: "Ongoing",
    targetSpecies: "Bengal Tiger, Indochinese Tiger",
    imageUrl: "https://example.com/tiger.jpg",
  },
  // TODO: Paste remaining program items from sheet2api.com (omit `id`)
];

async function runSeed() {
  try {
    await connectDB();

    await Wildlife.deleteMany({});
    await Program.deleteMany({});

    const insertedWildlife = await Wildlife.insertMany(wildlifeSeed);
    const insertedPrograms = await Program.insertMany(programSeed);

    logger.info(`Seeded ${insertedWildlife.length} wildlife record(s).`);
    logger.info(`Seeded ${insertedPrograms.length} program record(s).`);
  } catch (err) {
    logger.error("Seeding failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

runSeed();
```

Run it:

```powershell
npm run seed
```

---

## 12. Automated Testing (`tests/api.test.js`)

Because `app.js` is decoupled from `index.js`, Supertest imports `app` directly while `mongodb-memory-server` provides a clean in-memory database (your real DB is never touched):

```javascript
const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const app = require("../app");
const Wildlife = require("../src/models/Wildlife");
const Program = require("../src/models/Program");

let mongoServer;

beforeAll(async () => {
  process.env.NODE_ENV = "test";
  mongoServer = await MongoMemoryServer.create();
  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key of Object.keys(collections)) {
    await collections[key].deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.connection.close();
  await mongoServer.stop();
});

describe("Wildlife Nexus API", () => {
  test("GET /wildlife returns array of animals", async () => {
    await Wildlife.create({
      name: "Bengal Tiger",
      species: "Panthera tigris tigris",
      habitat: "Tropical Forest",
      diet: "Carnivore",
      status: "Endangered",
      lifespan: 15,
      weight: 220,
      height: 1.1,
      speed: 65,
      imageUrl: "https://example.com/bengal-tiger.jpg",
    });

    const res = await request(app).get("/wildlife");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].name).toBe("Bengal Tiger");
    expect(res.body[0].id).toBeDefined();
  });

  test("GET /programs returns array of programs", async () => {
    await Program.create({
      programName: "Project Tiger",
      country: "India",
      govermentAgency: "MoEFCC",
      description: "Conserving Bengal tigers.",
      objectivesAndGoals: "Increase tiger population.",
      yearLaunched: 1973,
      currentStatus: "Ongoing",
      funding: "50 million",
      duration: "Ongoing",
      targetSpecies: "Bengal Tiger",
      imageUrl: "https://example.com/tiger.jpg",
    });

    const res = await request(app).get("/programs");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].programName).toBe("Project Tiger");
  });

  test("GET /programs/:id returns a single program", async () => {
    const program = await Program.create({
      programName: "Project Elephant",
      country: "India",
      govermentAgency: "MoEFCC",
      description: "Protecting elephant corridors.",
      objectivesAndGoals: "Prevent habitat fragmentation.",
      yearLaunched: 1992,
      currentStatus: "Ongoing",
      funding: "30 million",
      duration: "Ongoing",
      targetSpecies: "Asian Elephant",
      imageUrl: "https://example.com/elephant.jpg",
    });

    const res = await request(app).get(`/programs/${program.id}`);
    expect(res.status).toBe(200);
    expect(res.body.programName).toBe("Project Elephant");
  });

  test("GET /programs/:id returns 400 on invalid ObjectId", async () => {
    const res = await request(app).get("/programs/not-a-valid-id");
    expect(res.status).toBe(400);
  });

  test("POST /jointeam validates and saves application", async () => {
    const res = await request(app).post("/jointeam").send({
      firstName: "Asha",
      lastName: "Rao",
      email: "asha@example.com",
      contactNumber: ["9876543210"],
      country: "India",
      message: "Happy to volunteer.",
      terms: true,
    });

    expect(res.status).toBe(201);
    expect(res.text).toBe("Asha Rao, thank you for showing interest in joining");
  });

  test("POST /contactus validates and saves inquiry", async () => {
    const res = await request(app).post("/contactus").send({
      firstName: "Asha",
      lastName: "Rao",
      email: "asha@example.com",
      contactNumber: "9876543210",
      message: "Need details on rescues.",
      terms: true,
    });

    expect(res.status).toBe(201);
    expect(res.text).toBe(
      "Asha Rao, out team will get back to you within 24 hrs."
    );
  });

  test("DELETE /program/:id deletes a program and returns exact message", async () => {
    const program = await Program.create({
      programName: "Project Snow Leopard",
      country: "India",
      govermentAgency: "MoEFCC",
      description: "High-altitude conservation.",
      objectivesAndGoals: "Protect snow leopards.",
      yearLaunched: 2009,
      currentStatus: "Ongoing",
      funding: "15 million",
      duration: "Ongoing",
      targetSpecies: "Snow Leopard",
      imageUrl: "https://example.com/snow-leopard.jpg",
    });

    const res = await request(app).delete(`/program/${program.id}`);
    expect(res.status).toBe(200);
    expect(res.text).toBe("Project Snow Leopard deleted Successfully");

    const check = await Program.findById(program.id);
    expect(check).toBeNull();
  });
});
```

---

## 13. Running & Verifying the Backend

```powershell
# 1. Start MongoDB (if running locally)
# 2. Seed sample data
npm run seed

# 3. Run automated tests
npm test

# 4. Start dev server
npm run dev
```

Verify in browser / Postman:
- Health check: `http://localhost:3000/health`
- Swagger UI: `http://localhost:3000/api-docs`
- `GET http://localhost:3000/wildlife`
- `GET http://localhost:3000/programs`
- `GET http://localhost:3000/programs/<id>`
- `POST http://localhost:3000/jointeam`
- `POST http://localhost:3000/contactus`
- `DELETE http://localhost:3000/program/<id>`

---

## 14. Connecting the Frontend (`e:\Wildlife-Nexus`)

Once all 6 backend endpoints pass in Swagger and Jest, apply these changes in `e:\Wildlife-Nexus`:

### 14.1 Create `e:\Wildlife-Nexus\.env`

```env
VITE_API_BASE_URL=http://localhost:3000
```

*(Ensure `.env` is listed in `e:\Wildlife-Nexus\.gitignore`.)*

### 14.2 Update `src/redux/action/action.js`

Add the base URL constant at the top and point `FetchProgramData` and `FetchWildlifeData` to your backend:

```javascript
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

export const FetchProgramData = createFetchThunk({
  url: `${API_BASE_URL}/programs`,
  stateKey: "ProgramData",
  label: "program data",
  requestType: FETCH_PROGRAM_REQUEST,
  successType: FETCH_PROGRAM_DATA,
  failureType: FETCH_PROGRAM_FAILURE,
});

export const FetchWildlifeData = createFetchThunk({
  url: `${API_BASE_URL}/wildlife`,
  stateKey: "WildlifeData",
  label: "wildlife data",
  requestType: FETCH_WILDLIFE_REQUEST,
  successType: FETCH_WILDLIFE_DATA,
  failureType: FETCH_WILDLIFE_FAILURE,
});
```

*(Leave `FetchBlogData`, `FetchGovProgramData`, and `FetchTeamData` on `sheet2api.com` for now.)*

### 14.3 Update `src/Pages/ProgramDetails.jsx` to call `GET /programs/:id`

Replace the Redux-only lookup so refreshing `/programs/:id` directly fetches from the backend API:

```javascript
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import PageLoader from "../Components/PageLoader";
import ErrorState from "../Components/ErrorState";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// Inside ProgramDetails component:
const { id } = useParams();
const [program, setProgram] = useState(null);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);

const fetchProgram = async () => {
  setIsLoading(true);
  setError(null);
  try {
    const res = await axios.get(`${API_BASE_URL}/programs/${id}`);
    setProgram(res.data);
  } catch (err) {
    if (err.response?.status === 404) {
      setProgram(null);
    } else {
      setError(
        err.response?.data?.error ||
          err.message ||
          "Failed to load program details."
      );
    }
  } finally {
    setIsLoading(false);
  }
};

useEffect(() => {
  fetchProgram();
}, [id]);
```

Update `onRetry` in `<ErrorState>` to `fetchProgram`.

### 14.4 Connect `src/Pages/ContactUs.jsx` to `POST /contactus`

```javascript
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// Replace onSubmit inside ContactUs:
const onSubmit = async (values, { resetForm, setSubmitting }) => {
  try {
    const res = await axios.post(`${API_BASE_URL}/contactus`, values);
    toast.success(
      typeof res.data === "string"
        ? res.data
        : res.data?.message || "Form submitted successfully"
    );
    resetForm();
  } catch (err) {
    const msg =
      err.response?.data?.details?.[0]?.message ||
      err.response?.data?.error ||
      "Failed to submit inquiry. Please try again.";
    toast.error(msg);
  } finally {
    setSubmitting(false);
  }
};
```

### 14.5 Connect `src/Pages/JoinTeam.jsx` to `POST /jointeam`

Add `useRef` to clear the `<input type="file">` after a successful submit, and send `FormData` so the uploaded verification document is transmitted properly:

```javascript
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

// Inside JoinTeam component:
const fileInputRef = useRef(null);

const onSubmit = async (values, { resetForm, setSubmitting }) => {
  try {
    const formData = new FormData();
    formData.append("firstName", values.firstName);
    formData.append("lastName", values.lastName);
    formData.append("email", values.email);
    formData.append("contactNumber[0]", values.contactNumber[0] || "");
    if (values.contactNumber[1]) {
      formData.append("contactNumber[1]", values.contactNumber[1]);
    }
    formData.append("country", values.country);
    formData.append("message", values.message);
    formData.append("terms", String(values.terms));
    if (values.document) {
      formData.append("document", values.document);
    }

    const res = await axios.post(`${API_BASE_URL}/jointeam`, formData);
    toast.success(
      typeof res.data === "string"
        ? res.data
        : res.data?.message || "Application submitted successfully!"
    );
    resetForm();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  } catch (err) {
    const msg =
      err.response?.data?.details?.[0]?.message ||
      err.response?.data?.error ||
      "Failed to submit application. Please try again.";
    toast.error(msg);
  } finally {
    setSubmitting(false);
  }
};
```

Attach `ref={fileInputRef}` to the `#join-document` `<input type="file" ... />`.

### 14.6 Update `src/__tests__/ContactUs.test.jsx`

Mock `axios.post` so the test asserts against the backend response text instead of the old hardcoded toast:

```javascript
import axios from "axios";
import { vi } from "vitest";

vi.mock("axios");

// Inside the submit test:
axios.post.mockResolvedValueOnce({
  data: "Asha Rao, out team will get back to you within 24 hrs.",
});

// ...fill form & click submit...

const successMsg = await screen.findByText(/Asha Rao/i);
expect(successMsg).toBeInTheDocument();
expect(axios.post).toHaveBeenCalledTimes(1);
```

### 14.7 Verify frontend + backend together

Run both servers in separate terminals:

```powershell
# Terminal 1 (Backend)
cd e:\Wildlife-Nexus-Backend
npm run dev

# Terminal 2 (Frontend)
cd e:\Wildlife-Nexus
npm run dev
npm run test
npm run build
```

---

## 15. Phase 2 (Optional): Migrating Remaining Endpoints

Once the 6 required APIs are stable, you can also migrate the remaining `sheet2api.com` calls into MongoDB:

1. **`GET /blogs`** — fields: `blogTitle`, `websiteUrl`, `description`, `author`, `lastupdate`, `focusArea`, `facebook`, `twitter`, `instagram`, `linkedin`, `imageUrl`.
2. **`GET /initiatives`** (for `GovProgram` carousel on Join Team) — fields: `programName`, `country`, `year`, `description`, `goverment`, `imageUrl`.
3. **`GET /team`** (for `TeamData` carousel on Join Team) — fields: `Name`, `experience`, `imageUrl`.

---

## 16. Backend `README.md` Template

Copy this into `e:\Wildlife-Nexus-Backend\README.md`:

```markdown
# Wildlife Nexus — Backend (Guardians of Wildlife)

REST API backend for the Wildlife Nexus conservation application built with Node.js, Express.js, and MongoDB (Mongoose).

## Architecture
- `app.js`: Express configuration, middleware, Swagger UI, routes, and error handlers ONLY (no DB connection or `app.listen()`).
- `index.js`: Loads `.env`, connects to MongoDB, and starts the HTTP server.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/wildlife` | Get all wildlife animals (supports `?name=` and `?status=`) |
| POST | `/jointeam` | Submit "Join Our Team" application (`multipart/form-data` or JSON) |
| GET | `/programs` | Get all government programs |
| GET | `/programs/:id` | Get a specific government program by ID |
| POST | `/contactus` | Submit a "Contact Us" inquiry |
| DELETE | `/program/:id` | Delete a program by ID (backend only) |

## Setup
```bash
npm install
cp .env.example .env   # Configure MONGO_URI and CORS_ORIGIN
npm run seed           # Seed Wildlife & Program collections
npm run dev            # Start server with nodemon at http://localhost:3000
```

## Documentation & Tests
- **Swagger UI:** http://localhost:3000/api-docs
- **Run Tests:** `npm test`
- **Logs:** Written to console and `logs/` (`combined.log`, `error.log`)
```
