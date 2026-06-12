// src/data/endpoints.js
// All Salora API endpoints extracted from Postman collection

export const API_BASE_URL = "{{baseUrl}}";

export const NAV_SECTIONS = [
  {
    label: "Getting Started",
    items: ["overview", "authentication"],
  },
  {
    label: "Customer Onboarding",
    items: [
      "CustomerRegister",
      "Address",
      "Address Update",
      "BankAccount",
      "ProfessionalDetail",
      "NomineeDetail",
      "ReferenceDetail",
      "BureauDetail",
      "Consent",
    ],
  },
  {
    label: "KYC & Verification",
    items: [
      "digilocker",
      "updatePanNumber",
      "updateDob",
      "fullPanDetail",
      "aadhaarJson",
    ],
  },
  {
    label: "Loan Management",
    items: [
      "Loan Create",
      "status-tracker",
      "approve details",
      "masterData",
      "calculateEMI",
      "EMI schedule",
    ],
  },
  {
    label: "Documents & Reports",
    items: [
      "DocumentUpload",
      "Cibil Json",
      "Cibil Pdf generate",
      "loanAgreement(e-sign)",
      "agreement/details",
    ],
  },
  {
    label: "Account Aggregator",
    items: [
      "oneMoney(account aggregator)",
      "OneMoney Json",
      "Onemoney Excel",
    ],
  },
  {
    label: "Payments",
    items: [
      "generateUpiMandate",
      "RazorpayMandateStatus",
      "Recurring createOrder",
      "Executes recurringPayment",
      "Create Payment Link",
      "delete-token",
    ],
  },
  {
    label: "Webhooks",
    items: ["webhook Get All"],
  },
];

export const ENDPOINTS = {
  // ── AUTH ───────────────────────────────────────────────────
  authentication: {
    id: "authentication",
    name: "Login Auth",
    method: "POST",
    path: "/api/admin/login",
    auth: false,
    description:
      "Authenticate and authorize access to the partner platform. Generates a secure Bearer token required for all subsequent API calls. The token is issued based on client credentials (admin ID and password).",
    queryParams: [],
    bodyParams: [
      { name: "userName", type: "string", required: true, desc: "Partner's unique admin login ID provided by Salora" },
      { name: "password", type: "string", required: true, desc: "Secure password provided by Salora" },
    ],
    bodyExample: `{
  "userName": "{{userName}}",
  "password": "{{password}}"
}`,
    responseExample: `{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "message": "Login successful"
}`,
  },

  // ── CUSTOMER ONBOARDING ────────────────────────────────────
  CustomerRegister: {
    id: "CustomerRegister",
    name: "Customer Register",
    method: "POST",
    path: "/api/customer/addCustomerData",
    auth: true,
    description:
      "Register a new customer on the partner platform. Collects and validates customer details, assigns a unique customer ID, and prepares the profile for loan processing including KYC verification and eligibility checks.",
    queryParams: [],
    bodyParams: [
      { name: "partnerCustomerId", type: "string", required: true,  desc: "Unique identifier generated for the partner" },
      { name: "borrowerName",      type: "string", required: true,  desc: "Full name as per PAN" },
      { name: "mobileNumber",      type: "string", required: true,  desc: "Customer's 10-digit phone number" },
      { name: "email",             type: "string", required: false, desc: "Customer's personal email address" },
      { name: "dob",               type: "string", required: true,  desc: "Date of birth in YYYY-MM-DD format" },
      { name: "gender",            type: "number", required: true,  desc: "1 = Male, 2 = Female, 3 = Other" },
      { name: "maritalStatus",     type: "string", required: false, desc: "1 = Married, 2 = Unmarried, 3 = Widow" },
      { name: "spouseName",        type: "string", required: false, desc: "Name of spouse (if married)" },
      { name: "panNumber",         type: "string", required: true,  desc: "Customer's PAN card number" },
      { name: "aadhaarNumber",     type: "string", required: true,  desc: "Customer's Aadhaar number (last 4 digits or full)" },
      { name: "fatherName",        type: "string", required: false, desc: "Father's name" },
      { name: "pinCode",           type: "number", required: true,  desc: "Customer's area pin code" },
      { name: "loanAmount",        type: "string", required: true,  desc: "Requested loan amount" },
      { name: "loanType",          type: "number", required: true,  desc: "1 = Personal Loan, 2 = Business Loan" },
      { name: "matchScoreSelfie",  type: "string", required: false, desc: "Selfie match score percentage" },
      { name: "ckycId",            type: "string", required: false, desc: "Customer KYC ID" },
    ],
    bodyExample: `{
  "partnerCustomerId": "973475897",
  "borrowerName": "Prabhat Kumar",
  "mobileNumber": "7557555400",
  "email": "prabhat@gmail.com",
  "dob": "1999-01-05",
  "gender": 1,
  "maritalStatus": "1",
  "panNumber": "FVEPK4067F",
  "aadhaarNumber": "6986",
  "fatherName": "RANJEET SINGH",
  "pinCode": 110045,
  "loanAmount": "50000",
  "loanType": 1
}`,
    responseExample: `{
  "success": true,
  "applicationId": "SC029024",
  "customerId": "CUS123456",
  "message": "Customer registered successfully"
}`,
  },

  Address: {
    id: "Address",
    name: "Add Address",
    method: "POST",
    path: "/api/address/addAddress",
    auth: true,
    description:
      "Register the customer's address details on the partner platform. Collects and validates address information essential for loan processing, KYC verification, and communication.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "landMark",    type: "string", required: true,  desc: "A nearby landmark to identify the address" },
      { name: "pinCode",     type: "number", required: true,  desc: "Postal code of the customer's area" },
      { name: "address",     type: "string", required: true,  desc: "The complete address of the customer" },
      { name: "longitude",   type: "string", required: false, desc: "Longitude coordinate of the address" },
      { name: "latitude",    type: "string", required: false, desc: "Latitude coordinate of the address" },
      { name: "addressType", type: "number", required: true,  desc: "1 = Current, 2 = Office, 3 = Permanent" },
    ],
    bodyExample: `{
  "landMark": "Near Central Park",
  "pinCode": 262414,
  "address": "123, Park Avenue",
  "longitude": "",
  "latitude": "30.3476",
  "addressType": 1
}`,
    responseExample: `{
  "success": true,
  "message": "Address added successfully"
}`,
  },

  "Address Update": {
    id: "Address Update",
    name: "Update Address",
    method: "POST",
    path: "/api/address/updateAddress",
    auth: true,
    description:
      "Update the customer's address when the existing address is incorrect or doesn't match credit bureau records. Helps ensure successful bureau hit and accurate KYC verification.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "landMark",    type: "string", required: false, desc: "A nearby landmark" },
      { name: "pinCode",     type: "number", required: true,  desc: "Postal code" },
      { name: "address",     type: "string", required: true,  desc: "Updated complete address" },
      { name: "longitude",   type: "number", required: false, desc: "Longitude coordinate" },
      { name: "latitude",    type: "number", required: false, desc: "Latitude coordinate" },
      { name: "state",       type: "number", required: false, desc: "State ID" },
      { name: "addressType", type: "number", required: true,  desc: "1 = Current, 2 = Office, 3 = Permanent" },
    ],
    bodyExample: `{
  "landMark": "Near City Mall",
  "pinCode": 263140,
  "address": "H.No 12, Sector 5, Haldwani, Uttarakhand",
  "longitude": 79.5191,
  "latitude": 29.2204,
  "state": 5,
  "addressType": 1
}`,
    responseExample: `{
  "success": true,
  "message": "Address updated successfully"
}`,
  },

  BankAccount: {
    id: "BankAccount",
    name: "Bank Account",
    method: "POST",
    path: "/api/account/updateAddAccount",
    auth: true,
    description:
      "Register the customer's bank account details. Essential for loan disbursement, EMI deductions, and repayments in the co-lending platform.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "accountNumber", type: "string", required: true, desc: "Customer's bank account number" },
      { name: "ifscCode",      type: "string", required: true, desc: "IFSC code of the customer's bank branch" },
    ],
    bodyExample: `{
  "accountNumber": "59137875788934",
  "ifscCode": "KKBK0000177"
}`,
    responseExample: `{
  "success": true,
  "message": "Bank account registered successfully"
}`,
  },

  ProfessionalDetail: {
    id: "ProfessionalDetail",
    name: "Professional Detail",
    method: "POST",
    path: "/api/professional/updateProfessional",
    auth: true,
    description:
      "Register the customer's employment details, which are necessary for processing loan applications and determining eligibility based on the customer's professional background.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "companyName",       type: "string", required: true,  desc: "The company where the customer works or their own company" },
      { name: "designation",       type: "string", required: true,  desc: "Customer's job title/designation in the company" },
      { name: "professionalEmail", type: "string", required: false, desc: "Customer's professional email address" },
      { name: "salary",            type: "string", required: true,  desc: "Annual Income — salary / business (numeric value)" },
      { name: "salaryDate",        type: "number", required: false, desc: "Day of month when salary is paid (1 to 31)" },
      { name: "employmentType",    type: "number", required: true,  desc: "1 = Salaried, 2 = Self-Employed, 3 = Un-Employed" },
      { name: "ownership",         type: "number", required: false, desc: "1 = Proprietorship, 2 = Partnership, 3 = Corporation" },
      { name: "gst",               type: "string", required: false, desc: "Customer's GST number, if applicable" },
      { name: "ownerName",         type: "string", required: false, desc: "Name of the business owner (if applicable)" },
    ],
    bodyExample: `{
  "companyName": "Salora Capital Limited",
  "designation": "Software Engineer",
  "professionalEmail": "prabhat@saloracapital.com",
  "salary": "80000",
  "salaryDate": 1,
  "employmentType": 1,
  "ownership": 1,
  "gst": "",
  "ownerName": "prabhatsingh"
}`,
    responseExample: `{
  "success": true,
  "message": "Professional details saved successfully"
}`,
  },

  NomineeDetail: {
    id: "NomineeDetail",
    name: "Nominee Detail",
    method: "POST",
    path: "/api/nominee/updateNominee",
    auth: true,
    description:
      "Add a nominee's details for a customer. Ensures proper beneficiary assignment for loan accounts and enhances compliance with regulatory norms.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "nomineeName",   type: "string", required: true,  desc: "Full name of the nominee" },
      { name: "nomineeGender", type: "number", required: true,  desc: "1 = Male, 2 = Female, 3 = Others" },
      { name: "nomineeDob",    type: "string", required: false, desc: "Date of birth in YYYY-MM-DD format" },
    ],
    bodyExample: `{
  "nomineeName": "Ravi Kumar",
  "nomineeGender": 1,
  "nomineeDob": "1990-05-15"
}`,
    responseExample: `{
  "success": true,
  "message": "Nominee details added successfully"
}`,
  },

  ReferenceDetail: {
    id: "ReferenceDetail",
    name: "Reference Detail",
    method: "POST",
    path: "/api/reference/updateReference",
    auth: true,
    description:
      "Add reference details for a customer. Helps verify customer credibility and acts as a backup contact for verification and recovery purposes.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "referenceName",         type: "string", required: false, desc: "Full name of the reference person" },
      { name: "referenceMobileNumber", type: "string", required: false, desc: "10-digit mobile number" },
      { name: "referenceType",         type: "number", required: false, desc: "1 = Personal, 2 = Professional" },
    ],
    bodyExample: `{
  "referenceName": "Ram",
  "referenceMobileNumber": "9876543210",
  "referenceType": 1
}`,
    responseExample: `{
  "success": true,
  "message": "Reference details added successfully"
}`,
  },

  BureauDetail: {
    id: "BureauDetail",
    name: "Bureau Detail",
    method: "POST",
    path: "/api/bureau/updateAddBureau",
    auth: true,
    description:
      "Add bureau/credit information for a customer. Enables risk assessment based on credit score and repayment history, which is essential for loan underwriting and approvals.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "bureauType",   type: "number", required: false, desc: "1 = CIBIL, 2 = Experian, 3 = Equifax, 4 = Crif" },
      { name: "bureauScore",  type: "number", required: false, desc: "Numeric value representing the customer's credit score" },
      { name: "otherDetails", type: "string", required: false, desc: "Additional remarks about the bureau report" },
    ],
    bodyExample: `{
  "bureauType": 1,
  "bureauScore": 720,
  "otherDetails": "Good repayment history"
}`,
    responseExample: `{
  "success": true,
  "message": "Bureau details saved successfully"
}`,
  },

  Consent: {
    id: "Consent",
    name: "Consent",
    method: "POST",
    path: "/api/consent/update",
    auth: true,
    description:
      "Record a customer's consent for accessing and processing their information. Ensures regulatory compliance and provides a digital trail for customer approvals.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "consentType", type: "number", required: true, desc: "1=Register, 2=Agreement, 3=SanctionLetter, 4=Bank, 5=KYC, 6=Bureau, 7=AccountAggregator, 8=KeyFactStatement, 9=Emandate, 10=Mobile_Mail_Communication" },
      { name: "ipAddress",   type: "string", required: true, desc: "IP address from which consent was given" },
      { name: "consentTime", type: "string", required: true, desc: "ISO format: YYYY-MM-DDTHH:MM:SS" },
      { name: "deviceId",    type: "string", required: true, desc: "Device identifier or model used for giving consent" },
    ],
    bodyExample: `{
  "consentType": 1,
  "ipAddress": "192.168.1.1",
  "consentTime": "2024-01-15T10:30:00",
  "deviceId": "device_model_xyz"
}`,
    responseExample: `{
  "success": true,
  "message": "Consent recorded successfully"
}`,
  },

  // ── KYC ───────────────────────────────────────────────────
  digilocker: {
    id: "digilocker",
    name: "DigiLocker KYC",
    method: "POST",
    path: "/api/aadhaar/json",
    auth: true,
    description:
      "Fetch and verify customer identity documents from DigiLocker. Retrieves Aadhaar, PAN, and other supporting documents directly from government-verified sources for KYC verification.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "return_url", type: "string", required: true, desc: "Callback URL for consent and document fetch response" },
    ],
    bodyExample: `{
  "return_url": "https://yourapp.com/kyc-callback"
}`,
    responseExample: `{
  "success": true,
  "kycUrl": "https://digilocker.gov.in/...",
  "sessionId": "DL_SESSION_123"
}`,
  },

  updatePanNumber: {
    id: "updatePanNumber",
    name: "Update PAN",
    method: "POST",
    path: "/api/customer/updatePanNumber",
    auth: true,
    description:
      "Update the customer's PAN details when the existing PAN is incorrect or needs correction. Validates via NSDL/DigiLocker before updating the record.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "panNumber", type: "string", required: true, desc: "New corrected PAN number" },
    ],
    bodyExample: `{
  "panNumber": "FVEPK0896F"
}`,
    responseExample: `{
  "success": true,
  "message": "PAN updated successfully"
}`,
  },

  updateDob: {
    id: "updateDob",
    name: "Update DOB",
    method: "PUT",
    path: "/api/customer/updateDob",
    auth: true,
    description:
      "Update the customer's Date of Birth when it is incorrect or doesn't match official KYC documents. Ensures accurate identity verification and smooth bureau/KYC validation.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "dob", type: "string", required: true, desc: "Corrected date of birth in YYYY-MM-DD format" },
    ],
    bodyExample: `{
  "dob": "1995-07-24"
}`,
    responseExample: `{
  "success": true,
  "message": "Date of birth updated successfully"
}`,
  },

  fullPanDetail: {
    id: "fullPanDetail",
    name: "Full PAN Detail",
    method: "POST",
    path: "/api/pan/fullPanDetail",
    auth: true,
    description:
      "Fetch full PAN card details for a customer linked to the application. Used for KYC verification and identity validation.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: `// No request body required`,
    responseExample: `{
  "success": true,
  "panData": {
    "name": "PRABHAT KUMAR",
    "panNumber": "FVEPK4067F",
    "dob": "1999-01-05",
    "status": "VALID"
  }
}`,
  },

  aadhaarJson: {
    id: "aadhaarJson",
    name: "Aadhaar JSON",
    method: "GET",
    path: "/api/aadhaar/aadhaarJson",
    auth: true,
    description:
      "Fetch the Aadhaar JSON data for a customer linked to the application. Returns verified Aadhaar details from DigiLocker.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "aadhaarData": {
    "name": "Prabhat Kumar",
    "dob": "1999-01-05",
    "gender": "M",
    "address": "123 Park Avenue..."
  }
}`,
  },

  // ── LOAN MANAGEMENT ───────────────────────────────────────
  "Loan Create": {
    id: "Loan Create",
    name: "Loan Create",
    method: "POST",
    path: "/api/lead/createLoan",
    auth: true,
    description:
      "Configure loan product details in the co-lending platform. Defines interest, fees, tenure, and repayment structure essential for loan disbursement and EMI calculation.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "interestRate",     type: "number", required: true,  desc: "Annual interest rate in %" },
      { name: "interestRateType", type: "number", required: true,  desc: "1 = Flat, 2 = Reducing" },
      { name: "processFee",       type: "number", required: true,  desc: "Processing fee in %" },
      { name: "otherDeduction",   type: "number", required: false, desc: "Additional deduction fee in %" },
      { name: "loanAmount",       type: "number", required: true,  desc: "Total loan principal amount" },
      { name: "tenureInDays",     type: "number", required: true,  desc: "Duration of the loan in days" },
      { name: "repaymentType",    type: "number", required: true,  desc: "1 = Daily, 2 = Weekly, 3 = Monthly" },
      { name: "numberOfEmi",      type: "number", required: true,  desc: "Total number of EMIs to repay the loan" },
      { name: "productName",      type: "string", required: true,  desc: "PERSONAL LOAN, BUSINESS LOAN, INSTA LOAN" },
      { name: "disbursedDate",    type: "string", required: false, desc: "Disbursement date (any date)" },
    ],
    bodyExample: `{
  "interestRate": 18,
  "interestRateType": 1,
  "processFee": 2,
  "otherDeduction": 0,
  "loanAmount": 50000,
  "tenureInDays": 365,
  "repaymentType": 3,
  "numberOfEmi": 12,
  "productName": "Personal Loan",
  "disbursedDate": "2024-01-15"
}`,
    responseExample: `{
  "success": true,
  "loanId": "LOAN987654",
  "message": "Loan created successfully"
}`,
  },

  "status-tracker": {
    id: "status-tracker",
    name: "Status Tracker",
    method: "GET",
    path: "/api/track/status",
    auth: true,
    description:
      "Fetch the current processing status of a customer's loan application. Tracks each stage of the loan lifecycle — underwriting, verification, approval, and disbursement.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique ID of the loan application (e.g. SC029024)" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "applicationId": "SC029024",
  "status": "APPROVED",
  "stage": "DISBURSEMENT_PENDING",
  "updatedAt": "2024-01-15T10:30:00"
}`,
  },

  "approve details": {
    id: "approve details",
    name: "Approve Details",
    method: "GET",
    path: "/api/approve/details",
    auth: true,
    description:
      "Fetch loan approval details using Application ID. Returns amount, rate, tenure, approval status and full breakdown of the approved loan terms.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "applicantName": "Prabhat Kumar",
  "loanAmountApproved": 50000,
  "interestRate": 18,
  "tenure": 12,
  "processingFee": 2,
  "disbursedAmount": 49000,
  "approvalDate": "2024-01-15",
  "status": "APPROVED"
}`,
  },

  masterData: {
    id: "masterData",
    name: "Master Data",
    method: "GET",
    path: "/api/customer/masterData",
    auth: true,
    description:
      "Fetch all customer-related details linked with a specific Application ID. Provides a complete snapshot of personal info, loan details, KYC, AA data, CIBIL, and eSign status — all in one response.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "customer": { "name": "Prabhat Kumar", "mobile": "7557555400" },
  "kyc": { "panVerified": true, "aadhaarVerified": true },
  "loan": { "amount": 50000, "status": "APPROVED" },
  "bureau": { "score": 720, "type": "CIBIL" }
}`,
  },

  calculateEMI: {
    id: "calculateEMI",
    name: "Calculate EMI",
    method: "POST",
    path: "/api/productLogic/calculateEMI",
    auth: true,
    description:
      "Calculate the EMI amount and repayment schedule based on loan parameters before creating the actual loan product.",
    queryParams: [],
    bodyParams: [
      { name: "loanAmount",       type: "number", required: true,  desc: "Total principal loan amount" },
      { name: "tenureInDays",     type: "number", required: true,  desc: "Loan tenure in days" },
      { name: "interestRate",     type: "number", required: true,  desc: "Annual interest rate in %" },
      { name: "interestRateType", type: "number", required: true,  desc: "1 = Flat, 2 = Reducing" },
      { name: "processFee",       type: "number", required: true,  desc: "Processing fee in %" },
      { name: "otherDeduction",   type: "number", required: false, desc: "Additional deduction in %" },
      { name: "repaymentType",    type: "number", required: true,  desc: "1 = Daily, 2 = Weekly, 3 = Monthly" },
      { name: "numberOfEmi",      type: "number", required: true,  desc: "Total number of EMIs" },
    ],
    bodyExample: `{
  "loanAmount": 10000,
  "tenureInDays": 90,
  "interestRate": 1,
  "interestRateType": 1,
  "processFee": 8,
  "otherDeduction": 0,
  "repaymentType": 2,
  "numberOfEmi": 3
}`,
    responseExample: `{
  "success": true,
  "emiAmount": 3500,
  "totalRepayable": 10500,
  "disbursedAmount": 9200,
  "schedule": [
    { "emiNo": 1, "amount": 3500, "dueDate": "2024-02-01" }
  ]
}`,
  },

  "EMI schedule": {
    id: "EMI schedule",
    name: "EMI Schedule",
    method: "GET",
    path: "/api/emi/schedule",
    auth: true,
    description:
      "Generate and fetch the complete EMI schedule of a loan. Provides a full breakdown of all EMIs including due dates, principal, interest amounts, and payment status.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "loanAmount": 50000,
  "totalEmi": 12,
  "emiAmount": 4584,
  "schedule": [
    { "emiNo": 1, "dueDate": "2024-02-15", "principal": 4167, "interest": 417, "status": "PAID" },
    { "emiNo": 2, "dueDate": "2024-03-15", "principal": 4167, "interest": 417, "status": "PENDING" }
  ]
}`,
  },

  // ── DOCUMENTS ─────────────────────────────────────────────
  DocumentUpload: {
    id: "DocumentUpload",
    name: "Document Upload",
    method: "POST",
    path: "/api/s3/upload",
    auth: true,
    description:
      "Upload documents to the co-lending platform via S3. Supports KYC, loan agreement, bureau, and other document types. Uses multipart/form-data.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "documentName",   type: "string", required: true, desc: "Name of the document: aadhaar_front, aadhaar_back, selfie, pan_card, etc." },
      { name: "documentTypeId", type: "number", required: true, desc: "1=Selfie, 2=Aadhaar Front, 3=Aadhaar Back, 4=Aadhaar JSON, 5=PAN Card, 6=PAN JSON, 7=Bureau Report, 8=Bureau JSON, 9=Verification Report, 10=Sanction Letter, 11=Key Fact Letter, 12=Loan Agreement, 13=Bank Statement, 14=Penny JSON, 16=Full Aadhaar, 17=Aadhaar XML, 19=Utility Bill, 24=Salary Slip, 31=OneMoney JSON" },
      { name: "file",           type: "binary", required: true, desc: "The actual file binary (multipart/form-data)" },
    ],
    bodyExample: `// multipart/form-data
{
  "documentName": "aadhaar_front",
  "documentTypeId": 2,
  "file": <binary>
}`,
    responseExample: `{
  "success": true,
  "documentId": "DOC_123",
  "s3Url": "https://s3.amazonaws.com/...",
  "message": "Document uploaded successfully"
}`,
  },

  "Cibil Json": {
    id: "Cibil Json",
    name: "CIBIL JSON",
    method: "GET",
    path: "/api/s3/download/{{applicationId}}",
    auth: true,
    description:
      "Fetch the customer's credit report JSON from CIBIL bureau using the Application ID. All customer details (PAN, DOB, etc.) are fetched internally from the system.",
    queryParams: [],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "cibilScore": 720,
  "customerName": "PRABHAT KUMAR",
  "pan": "FVEPK4067F",
  "accountSummary": { "totalAccounts": 3, "activeAccounts": 1 },
  "reportDate": "2024-01-15"
}`,
  },

  "Cibil Pdf generate": {
    id: "Cibil Pdf generate",
    name: "CIBIL PDF Generate",
    method: "GET",
    path: "/api/cibil/generate/{{applicationId}}",
    auth: true,
    description:
      "Generate a PDF report of the customer's CIBIL credit data. Converts the CIBIL JSON response into a formatted PDF for viewing, downloading, or record keeping.",
    queryParams: [],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "pdfUrl": "https://s3.amazonaws.com/cibil-reports/SC029024.pdf",
  "message": "CIBIL PDF generated successfully"
}`,
  },

  "loanAgreement(e-sign)": {
    id: "loanAgreement(e-sign)",
    name: "Loan Agreement eSign",
    method: "GET",
    path: "/api/eSign/agreement-url",
    auth: true,
    description:
      "Generate an eSign URL for digitally signing the loan agreement using Aadhaar OTP. The customer opens the URL to view and complete signing — making the process paperless and legally valid.",
    queryParams: [
      { name: "applicationId", required: true,  desc: "Unique loan application ID" },
      { name: "redirectUrl",   required: true,  desc: "URL to redirect after eSign completion" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "eSignUrl": "https://esign.provider.com/sign?token=...",
  "requestId": "ESIGN_REQ_123",
  "status": "PENDING"
}`,
  },

  "agreement/details": {
    id: "agreement/details",
    name: "Agreement Details",
    method: "GET",
    path: "/api/agreement/details",
    auth: true,
    description:
      "Fetch agreement details and eSign status for a loan application.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "agreementStatus": "SIGNED",
  "signedAt": "2024-01-15T14:30:00",
  "documentUrl": "https://s3.amazonaws.com/agreements/..."
}`,
  },

  // ── ACCOUNT AGGREGATOR ─────────────────────────────────────
  "oneMoney(account aggregator)": {
    id: "oneMoney(account aggregator)",
    name: "OneMoney Consent URL",
    method: "POST",
    path: "/api/oneMoney/oneMoney",
    auth: true,
    description:
      "Generate a consent URL for initiating the Account Aggregator (OneMoney) data fetch process. Redirects the customer to the AA platform to provide consent and share their financial data securely.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [
      { name: "returnUrl", type: "string", required: true, desc: "Callback URL where consent status will be sent after completion" },
    ],
    bodyExample: `{
  "returnUrl": "https://saloracapital.com"
}`,
    responseExample: `{
  "success": true,
  "consentUrl": "https://onemoney.in/consent?id=...",
  "consentId": "CONSENT_123",
  "status": "PENDING"
}`,
  },

  "OneMoney Json": {
    id: "OneMoney Json",
    name: "OneMoney JSON",
    method: "POST",
    path: "/api/oneMoney/fetchAndStore",
    auth: true,
    description:
      "Fetch Account Aggregator financial data in JSON format using Application ID. Returns verified bank account and transaction details after consent approval.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: `// No body required — pass applicationId as query param`,
    responseExample: `{
  "success": true,
  "bankName": "HDFC Bank",
  "accountNumber": "XXXX1234",
  "ifscCode": "HDFC0001234",
  "availableBalance": 45000,
  "transactions": [...]
}`,
  },

  "Onemoney Excel": {
    id: "Onemoney Excel",
    name: "OneMoney Excel",
    method: "GET",
    path: "/api/s3/downloadExcel",
    auth: true,
    description:
      "Generate and download an Excel report of the customer's bank account data fetched through Account Aggregator (OneMoney). Useful for income analysis and loan underwriting.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "excelUrl": "https://s3.amazonaws.com/aa-reports/SC029024.xlsx",
  "message": "Excel report generated"
}`,
  },

  // ── PAYMENTS ───────────────────────────────────────────────
  generateUpiMandate: {
    id: "generateUpiMandate",
    name: "Generate UPI Mandate",
    method: "POST",
    path: "/api/razorpay/generateUpiMandate",
    auth: true,
    description:
      "Generate a UPI autopay mandate via Razorpay for a loan application. Used to set up recurring EMI deductions from the customer's bank account.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: `// No body required — applicationId passed as query param`,
    responseExample: `{
  "success": true,
  "mandateId": "mandate_ABC123",
  "mandateUrl": "https://razorpay.com/mandate/...",
  "status": "CREATED"
}`,
  },

  RazorpayMandateStatus: {
    id: "RazorpayMandateStatus",
    name: "Mandate Status",
    method: "POST",
    path: "/api/razorpay/fetchPayments",
    auth: true,
    description:
      "Fetch the current status of a Razorpay payment mandate for a given loan application.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: `// No body required — applicationId passed as query param`,
    responseExample: `{
  "success": true,
  "mandateStatus": "ACTIVE",
  "mandateId": "mandate_ABC123",
  "emiAmount": 4584
}`,
  },

  "Recurring createOrder": {
    id: "Recurring createOrder",
    name: "Create Order",
    method: "POST",
    path: "/api/razorpay/createOrder",
    auth: true,
    description:
      "Create a recurring payment order via Razorpay for EMI collection against an active mandate.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: `// No body required — applicationId passed as query param`,
    responseExample: `{
  "success": true,
  "orderId": "order_XYZ789",
  "amount": 458400,
  "currency": "INR"
}`,
  },

  "Executes recurringPayment": {
    id: "Executes recurringPayment",
    name: "Recurring Payment",
    method: "POST",
    path: "/api/razorpay/recurringPayment",
    auth: true,
    description:
      "Execute a recurring EMI payment via Razorpay against an active UPI mandate.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: `// No body required — applicationId passed as query param`,
    responseExample: `{
  "success": true,
  "paymentId": "pay_ABC123",
  "status": "CAPTURED",
  "amount": 4584
}`,
  },

  "Create Payment Link": {
    id: "Create Payment Link",
    name: "Create Payment Link",
    method: "GET",
    path: "/api/payin/createLink",
    auth: true,
    description:
      "Create a payment link for manual EMI repayment. The borrower can use this link to pay an outstanding amount.",
    queryParams: [
      { name: "applicationId", required: true,  desc: "Unique loan application ID" },
      { name: "amount",        required: true,  desc: "Payment amount in INR" },
      { name: "flags",         required: false, desc: "Payment flags (e.g. 4)" },
    ],
    bodyParams: [
      { name: "callbackUrl", type: "string", required: false, desc: "URL to redirect after payment" },
    ],
    bodyExample: `{
  "callbackUrl": "https://peday.money"
}`,
    responseExample: `{
  "success": true,
  "paymentLink": "https://rzp.io/l/ABC123",
  "expiresAt": "2024-01-22T10:30:00"
}`,
  },

  "delete-token": {
    id: "delete-token",
    name: "Delete Token",
    method: "DELETE",
    path: "/api/razorpay/delete-token",
    auth: true,
    description:
      "Delete a Razorpay mandate token for a given loan. Used to cancel the UPI autopay setup when a customer wishes to discontinue recurring payments.",
    queryParams: [
      { name: "partnerLoanId", required: true, desc: "Partner's unique loan ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "message": "Mandate token deleted successfully"
}`,
  },

  // ── WEBHOOKS ───────────────────────────────────────────────
  "webhook Get All": {
    id: "webhook Get All",
    name: "Get All Webhooks",
    method: "GET",
    path: "/api/webhook/get",
    auth: true,
    description:
      "Retrieve all webhook events for a given application ID. Useful for tracking payment callbacks, consent updates, status changes, and other system events.",
    queryParams: [
      { name: "applicationId", required: true, desc: "Unique loan application ID" },
    ],
    bodyParams: [],
    bodyExample: null,
    responseExample: `{
  "success": true,
  "webhooks": [
    {
      "event": "payment.captured",
      "applicationId": "SC029024",
      "timestamp": "2024-01-15T10:30:00",
      "payload": { "amount": 4584, "status": "captured" }
    }
  ]
}`,
  },
};
