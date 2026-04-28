Village Address Autocomplete System

Overview:
This project implements a Village Address Autocomplete system that allows users to search Indian villages and automatically retrieve full hierarchical address including Subdistrict, District, State, and Country.

Tech Stack:
Frontend: React (Vite)
Backend: Node.js Express
Database: PostgreSQL
Data Processing: Python Pandas

Features:

* Village search autocomplete
* Full address auto-fill
* Hierarchical database
* REST APIs
* React UI

APIs:
GET /states
GET /districts/:stateId
GET /subdistricts/:districtId
GET /villages/:subdistrictId
GET /autocomplete?q=
GET /search?q=

Database Tables:
state
district
subdistrict
village

Hierarchy:
State → District → Subdistrict → Village

Dataset:
462,892 villages
Government census dataset
Processed using Python

Working:
User types village name
Autocomplete suggestions appear
User selects village
Full address displayed automatically

Future Improvements:

* Add pincode
* Add geo coordinates
* Add fuzzy search
* Deploy to cloud
