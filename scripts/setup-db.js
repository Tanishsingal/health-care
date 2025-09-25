const fs = require('fs');
const path = require('path');

console.log('🏥 Healthcare Platform Database Setup');
console.log('=====================================');

// Check if Docker is available and create PostgreSQL container
async function setupWithDocker() {
  const { exec } = require('child_process');
  const util = require('util');
  const execAsync = util.promisify(exec);

  try {
    console.log('📦 Checking Docker availability...');
    await execAsync('docker --version');
    
    console.log('🐳 Creating PostgreSQL container...');
    
    // Remove existing container if it exists
    try {
      await execAsync('docker rm -f healthcare-postgres');
    } catch (e) {
      // Container doesn't exist, which is fine
    }
    
    // Create new container
    const createCmd = `docker run --name healthcare-postgres ` +
      `-e POSTGRES_USER=healthcare_user ` +
      `-e POSTGRES_PASSWORD=healthcare_password ` +
      `-e POSTGRES_DB=healthcare_db ` +
      `-p 5432:5432 -d postgres:15`;
    
    await execAsync(createCmd);
    
    console.log('✅ PostgreSQL container created successfully!');
    console.log('⏳ Waiting for database to be ready...');
    
    // Wait for database to be ready
    await new Promise(resolve => setTimeout(resolve, 5000));
    
    return true;
  } catch (error) {
    console.log('❌ Docker setup failed:', error.message);
    return false;
  }
}

// Setup instructions for manual database installation
function showManualSetupInstructions() {
  console.log('📋 Manual Database Setup Instructions');
  console.log('====================================');
  console.log('');
  console.log('Since Docker is not available, please set up PostgreSQL manually:');
  console.log('');
  console.log('1. Install PostgreSQL:');
  console.log('   - Windows: Download from https://www.postgresql.org/download/windows/');
  console.log('   - macOS: brew install postgresql');
  console.log('   - Linux: sudo apt-get install postgresql postgresql-contrib');
  console.log('');
  console.log('2. Create database and user:');
  console.log('   psql -U postgres');
  console.log('   CREATE USER healthcare_user WITH PASSWORD \'healthcare_password\';');
  console.log('   CREATE DATABASE healthcare_db OWNER healthcare_user;');
  console.log('   GRANT ALL PRIVILEGES ON DATABASE healthcare_db TO healthcare_user;');
  console.log('   \\q');
  console.log('');
  console.log('3. Run the schema script:');
  console.log('   psql -U healthcare_user -d healthcare_db -f scripts/comprehensive_healthcare_schema.sql');
  console.log('');
}

// Create sample data script
function createSampleDataScript() {
  const sampleDataSQL = `
-- Sample data for healthcare platform development
-- Run this after the main schema is created

-- Insert sample users
INSERT INTO users (id, email, role, status, email_verified) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'admin@hospital.com', 'super_admin', 'active', true),
('550e8400-e29b-41d4-a716-446655440002', 'doctor@hospital.com', 'doctor', 'active', true),
('550e8400-e29b-41d4-a716-446655440003', 'nurse@hospital.com', 'nurse', 'active', true),
('550e8400-e29b-41d4-a716-446655440004', 'patient@hospital.com', 'patient', 'active', true),
('550e8400-e29b-41d4-a716-446655440005', 'pharmacist@hospital.com', 'pharmacist', 'active', true);

-- Insert user profiles
INSERT INTO user_profiles (id, user_id, first_name, last_name) VALUES
('550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440001', 'Admin', 'User'),
('550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440002', 'Dr. John', 'Smith'),
('550e8400-e29b-41d4-a716-446655440013', '550e8400-e29b-41d4-a716-446655440003', 'Sarah', 'Johnson'),
('550e8400-e29b-41d4-a716-446655440014', '550e8400-e29b-41d4-a716-446655440004', 'Jane', 'Doe'),
('550e8400-e29b-41d4-a716-446655440015', '550e8400-e29b-41d4-a716-446655440005', 'Mike', 'Wilson');

-- Insert sample medications
INSERT INTO medications (name, generic_name, category, requires_prescription, unit_price) VALUES
('Paracetamol 500mg', 'Acetaminophen', 'Analgesic', false, 0.50),
('Amoxicillin 250mg', 'Amoxicillin', 'Antibiotic', true, 2.00),
('Metformin 500mg', 'Metformin', 'Antidiabetic', true, 1.50),
('Lisinopril 10mg', 'Lisinopril', 'ACE Inhibitor', true, 3.00),
('Ibuprofen 400mg', 'Ibuprofen', 'NSAID', false, 0.75);

-- Insert sample lab test types
INSERT INTO lab_test_types (name, category, normal_range_text, unit, cost) VALUES
('Complete Blood Count', 'Hematology', '4.5-11.0 x10³/µL', 'x10³/µL', 25.00),
('Blood Glucose (Fasting)', 'Chemistry', '70-100 mg/dL', 'mg/dL', 15.00),
('Lipid Panel', 'Chemistry', 'Total Cholesterol <200 mg/dL', 'mg/dL', 35.00),
('Thyroid Function (TSH)', 'Endocrinology', '0.4-4.0 mIU/L', 'mIU/L', 45.00),
('Liver Function Test', 'Chemistry', 'ALT: 7-56 U/L', 'U/L', 30.00);

-- Insert sample doctor
INSERT INTO doctors (id, user_id, doctor_id, specialization, license_number, department, consultation_fee) VALUES
('550e8400-e29b-41d4-a716-446655440022', '550e8400-e29b-41d4-a716-446655440002', 'DOC001', 'Internal Medicine', 'LIC123456', 'General Medicine', 100.00);

-- Insert sample patient
INSERT INTO patients (id, user_id, patient_id, blood_group) VALUES
('550e8400-e29b-41d4-a716-446655440024', '550e8400-e29b-41d4-a716-446655440004', 'PAT001', 'O+');

-- Insert sample inventory
INSERT INTO inventory (medication_id, batch_number, quantity_available, expiry_date, cost_price, minimum_stock_level) 
SELECT id, 'BATCH001', 100, '2025-12-31'::date, unit_price * 0.8, 10
FROM medications;

COMMIT;
`;

  const scriptPath = path.join(__dirname, 'sample-data.sql');
  fs.writeFileSync(scriptPath, sampleDataSQL.trim());
  console.log('✅ Sample data script created at:', scriptPath);
}

// Create development utilities
function createDevUtilities() {
  const utilsContent = `
-- Development utility queries
-- Use these to quickly check your database setup

-- Check all users and their roles
SELECT u.email, u.role, u.status, up.first_name, up.last_name 
FROM users u 
LEFT JOIN user_profiles up ON u.id = up.user_id;

-- Check medications inventory
SELECT m.name, i.quantity_available, i.expiry_date, i.batch_number
FROM medications m
JOIN inventory i ON m.id = i.medication_id
ORDER BY m.name;

-- Check lab test types
SELECT name, category, cost, normal_range_text
FROM lab_test_types
ORDER BY category, name;

-- Quick stats
SELECT 
  'Total Users' as metric, COUNT(*) as count FROM users
UNION ALL
SELECT 
  'Total Medications' as metric, COUNT(*) as count FROM medications
UNION ALL
SELECT 
  'Total Lab Tests' as metric, COUNT(*) as count FROM lab_test_types;
`;

  const utilsPath = path.join(__dirname, 'dev-queries.sql');
  fs.writeFileSync(utilsPath, utilsContent.trim());
  console.log('✅ Development utilities created at:', utilsPath);
}

// Main setup function
async function main() {
  console.log('🚀 Starting database setup...');
  
  // Check if schema file exists
  const schemaPath = path.join(__dirname, 'comprehensive_healthcare_schema.sql');
  if (!fs.existsSync(schemaPath)) {
    console.log('❌ Schema file not found. Please ensure comprehensive_healthcare_schema.sql exists in the scripts folder.');
    process.exit(1);
  }
  
  // Try Docker setup first
  const dockerSuccess = await setupWithDocker();
  
  if (!dockerSuccess) {
    showManualSetupInstructions();
  }
  
  // Create helper scripts
  createSampleDataScript();
  createDevUtilities();
  
  console.log('');
  console.log('🎉 Database setup completed!');
  console.log('');
  console.log('📋 Next steps:');
  if (dockerSuccess) {
    console.log('1. Run the schema: psql -U healthcare_user -h localhost -d healthcare_db -f scripts/comprehensive_healthcare_schema.sql');
    console.log('2. Add sample data: psql -U healthcare_user -h localhost -d healthcare_db -f scripts/sample-data.sql');
  } else {
    console.log('1. Follow the manual setup instructions above');
    console.log('2. Run the schema file');
    console.log('3. Add sample data using the generated script');
  }
  console.log('4. Start the development server: npm run dev');
  console.log('');
  console.log('🔗 Database connection: postgresql://healthcare_user:healthcare_password@localhost:5432/healthcare_db');
}

// Run the setup
main().catch(console.error); 