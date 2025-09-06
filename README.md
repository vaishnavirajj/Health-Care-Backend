# Healthcare Backend API

Simple REST API for managing patients and doctors with authentication.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   ```
   DATABASE_URL=your_postgresql_url
   JWT_SECRET=mysecretkey123
   PORT=3000
   ```

3. **Run the server:**
   ```bash
   npm start
   ```

Server starts at `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Create new user account
- `POST /api/auth/login` - Login user (sets cookie)  
- `POST /api/auth/logout` - Logout user (clears cookie)

### Patients (Login Required)
- `POST /api/patients/` - Add new patient
- `GET /api/patients/` - Get all your patients
- `GET /api/patients/:id` - Get single patient details
- `PUT /api/patients/:id` - Update patient info
- `DELETE /api/patients/:id` - Delete patient

### Doctors (Login Required)
- `POST /api/doctors/` - Add new doctor
- `GET /api/doctors/` - Get all doctors
- `GET /api/doctors/:id` - Get single doctor details
- `PUT /api/doctors/:id` - Update doctor info
- `DELETE /api/doctors/:id` - Delete doctor

### Patient-Doctor Mapping (Login Required)
- `POST /api/mappings/` - Assign doctor to patient
- `GET /api/mappings/` - Get all your assignments
- `GET /api/mappings/:patient_id` - Get all doctors for a patient
- `DELETE /api/mappings/:id` - Remove doctor from patient

## How to Use

1. **Register:**
   ```json
   POST /api/auth/register
   {
     "name": "vaishnavi raj",
     "email": "vaishnaviraj950@example.com", 
     "password": "password123"
   }
   ```

2. **Login:**
   ```json
   POST /api/auth/login
   {
     "email": "vaishnavi@example.com",
     "password": "password123"
   }
   ```

3. **Add Patient:**
   ```json
   POST /api/patients/
   {
     "name": "Patient Name",
     "age": 25,
     "phone": "1234567875"
   }
   ```

4. **Add Doctor:**
   ```json
   POST /api/doctors/
   {
     "name": "Dr. Kajal",
     "specialization": "Cardiology",
     "phone": "09876543231"
   }
   ```


