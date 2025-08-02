# Validation Rules for User Registration

## 📋 **Registration Requirements**

### **Required Fields:**
- `name` - User's full name
- `email` - User's email address
- `phone` - User's phone number
- `password` - User's password
- `confirmPassword` - Password confirmation

---

## ✅ **Validation Rules**

### **1. Name Validation**
- **Required:** Yes
- **Minimum Length:** 2 characters
- **Trimming:** Automatic whitespace removal
- **Example:** `"John Doe"` ✅ | `"A"` ❌

### **2. Email Validation**
- **Required:** Yes
- **Format:** Must be a valid email format
- **Uniqueness:** Must be unique (no duplicate emails)
- **Case:** Automatically converted to lowercase
- **Trimming:** Automatic whitespace removal
- **Examples:**
  - ✅ `"john@example.com"`
  - ✅ `"user.name@domain.co.uk"`
  - ❌ `"invalid-email"`
  - ❌ `"john@.com"`

### **3. Phone Number Validation**
- **Required:** Yes
- **Format:** Exactly 10 digits (no spaces, dashes, or other characters)
- **Uniqueness:** Must be unique (no duplicate phone numbers)
- **Trimming:** Automatic whitespace removal
- **Examples:**
  - ✅ `"1234567890"`
  - ✅ `"9876543210"`
  - ❌ `"123-456-7890"`
  - ❌ `"123456789"`
  - ❌ `"12345678901"`

### **4. Password Validation**
- **Required:** Yes
- **Minimum Length:** 6 characters
- **Confirmation:** Must match `confirmPassword` field
- **Hashing:** Automatically hashed with bcrypt
- **Examples:**
  - ✅ `"password123"`
  - ✅ `"MySecurePass123!"`
  - ❌ `"12345"` (too short)

### **5. Password Confirmation**
- **Required:** Yes
- **Matching:** Must exactly match the `password` field
- **Examples:**
  - ✅ `password: "123456"`, `confirmPassword: "123456"`
  - ❌ `password: "123456"`, `confirmPassword: "654321"`

---

## 🚨 **Error Responses**

### **400 Bad Request (Validation Errors)**
```json
{
  "success": false,
  "message": "Name must be at least 2 characters long, Please enter a valid email address"
}
```

### **409 Conflict (Duplicate Data)**
```json
{
  "success": false,
  "message": "Email already registered"
}
```
or
```json
{
  "success": false,
  "message": "Phone number already registered"
}
```

### **201 Created (Success)**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "createdAt": "2023-09-06T10:30:00.000Z"
  }
}
```

---

## 🧪 **Testing Examples**

### **Valid Registration Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "confirmPassword": "password123"
}
```

### **Invalid Requests:**
```json
// Missing confirmPassword
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123"
}
```

```json
// Invalid email format
{
  "name": "John Doe",
  "email": "invalid-email",
  "phone": "1234567890",
  "password": "password123",
  "confirmPassword": "password123"
}
```

```json
// Phone number too short
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "123456789",
  "password": "password123",
  "confirmPassword": "password123"
}
```

```json
// Passwords don't match
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "password": "password123",
  "confirmPassword": "differentpassword"
}
```

---

## 🔧 **Database Constraints**

### **MongoDB Schema Validation:**
- **Email:** Unique index, lowercase, email format validation
- **Phone:** Unique index, exactly 10 digits validation
- **Name:** Minimum 2 characters, trimming
- **Password:** Minimum 6 characters, hashed storage

### **Automatic Features:**
- **Timestamps:** `createdAt` and `updatedAt` automatically added
- **Data Sanitization:** Automatic trimming and case conversion
- **Error Handling:** Comprehensive error messages for all validation failures 