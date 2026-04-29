# Ticket API Documentation

API quản lý phiếu liên hệ (contact tickets) từ các landing page.

## Overview

- **Base URL**: `/api/v1.0/ticket`
- **Authentication**: 
  - `GET`, `PUT`, `DELETE`: Yêu cầu Bearer token
  - `POST`: Public (không cần auth) - dùng cho form landing page

## Database Schema

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | UUID | Auto | Primary key |
| `website` | VARCHAR(255) | ✅ | Phân biệt landing page (VD: "ecommerce", "landing-page-1") |
| `full_name` | VARCHAR(255) | ✅ | Họ và tên người liên hệ |
| `phone_number` | VARCHAR(20) | ✅ | Số điện thoại VN format |
| `email` | VARCHAR(255) | ❌ | Email (optional) |
| `message` | TEXT | ✅ | Nội dung yêu cầu/câu hỏi |
| `status` | ENUM | Auto | `New` \| `Processing` \| `Completed` \| `Cancelled` |
| `created_at` | TIMESTAMP | Auto | Thời gian tạo |
| `updated_at` | TIMESTAMP | Auto | Thời gian cập nhật |
| `created_by` | UUID | Auto | User ID (null nếu từ public form) |
| `updated_by` | UUID | Auto | User ID cập nhật |

## Status Flow

```
New → Processing → Completed
           ↓
        Cancelled
```

- **New**: Phiếu vừa tạo, chưa xử lý
- **Processing**: Đang xử lý
- **Completed**: Đã hoàn thành
- **Cancelled**: Đã hủy

## API Endpoints

### 1. Create Ticket (Public)

Tạo phiếu liên hệ từ landing page form.

```http
POST /api/v1.0/ticket
Content-Type: application/json
```

**Request Body:**

```json
{
  "website": "ecommerce",
  "full_name": "Nguyễn Văn A",
  "phone_number": "0901234567",
  "email": "user@example.com",
  "message": "Tôi muốn tư vấn về sản phẩm",
  "status": "New"
}
```

**Validation Rules:**

| Field | Rule |
|-------|------|
| `website` | Required, 1-255 chars |
| `full_name` | Required, 1-255 chars |
| `phone_number` | Required, VN format: `0901234567`, `+84901234567`, `84912345678` |
| `email` | Optional, format email hợp lệ |
| `message` | Required, 1-10000 chars |
| `status` | Optional, chỉ cho phép `"New"` khi tạo |

**Phone Number Format (Vietnam):**
- Bắt đầu bằng `0`, `84`, hoặc `+84`
- Theo sau là đầu số `2-9` (VD: 9x, 8x, 7x, 5x, 3x)
- Tổng 9-10 số sau mã vùng
- **Valid**: `0901234567`, `+84901234567`, `84912345678`
- **Invalid**: `123456`, `090123`, `+55123456789`

**Response 200:**

```json
{
  "status": "success",
  "message": "Ticket created successfully",
  "responseData": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "website": "ecommerce",
    "full_name": "Nguyễn Văn A",
    "phone_number": "0901234567",
    "email": "user@example.com",
    "message": "Tôi muốn tư vấn về sản phẩm",
    "status": "New",
    "created_at": "2026-04-28T09:53:01.077Z",
    "updated_at": "2026-04-28T09:53:01.077Z",
    "created_by": null,
    "updated_by": null
  }
}
```

**Error Response 400 (Validation Error):**

```json
{
  "status": "fail",
  "message": "Dữ liệu đầu vào không hợp lệ",
  "violation": [
    "phone_number không hợp lệ (VD: 0901234567 hoặc +84901234567)",
    "email không hợp lệ"
  ]
}
```

---

### 2. Get All Tickets (Admin)

Lấy danh sách phiếu với filter, sort, pagination.

```http
GET /api/v1.0/ticket
Authorization: Bearer <token>
```

**Query Parameters:**

| Param | Type | Description | Example |
|-------|------|-------------|---------|
| `filters` | JSON | Filter conditions | `{"website":"ecommerce"}` |
| `sortField` | string | Field sort | `created_at` |
| `sortOrder` | string | `ASC` hoặc `DESC` | `DESC` |
| `page` | number | Page number (1-based) | `1` |
| `pageSize` | number | Items per page | `20` |

**Filter Examples:**

```http
# Lọc theo website
GET /api/v1.0/ticket?filters={"website":"ecommerce"}

# Lọc theo status
GET /api/v1.0/ticket?filters={"status":"New"}

# Lọc theo phone
GET /api/v1.0/ticket?filters={"phone_number":"0901234567"}

# Combined
GET /api/v1.0/ticket?filters={"website":"ecommerce","status":"Processing"}&sortField=created_at&sortOrder=DESC&page=1&pageSize=20
```

**Response 200:**

```json
{
  "status": "success",
  "message": "Success",
  "responseData": {
    "count": 150,
    "page": 1,
    "pageSize": 20,
    "rows": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "website": "ecommerce",
        "full_name": "Nguyễn Văn A",
        "phone_number": "0901234567",
        "email": "user@example.com",
        "message": "Tôi muốn tư vấn về sản phẩm",
        "status": "New",
        "created_at": "2026-04-28T09:53:01.077Z",
        "updated_at": "2026-04-28T09:53:01.077Z",
        "created_by": null,
        "updated_by": null
      }
    ]
  }
}
```

---

### 3. Get Ticket by ID (Admin)

```http
GET /api/v1.0/ticket/:id
Authorization: Bearer <token>
```

**Response 200:**

```json
{
  "status": "success",
  "message": "Success",
  "responseData": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "website": "ecommerce",
    "full_name": "Nguyễn Văn A",
    "phone_number": "0901234567",
    "email": "user@example.com",
    "message": "Tôi muốn tư vấn về sản phẩm",
    "status": "New",
    "created_at": "2026-04-28T09:53:01.077Z",
    "updated_at": "2026-04-28T09:53:01.077Z",
    "created_by": null,
    "updated_by": null
  }
}
```

**Error 404:**

```json
{
  "status": "fail",
  "message": "Record with id xxx not found"
}
```

---

### 4. Update Ticket (Admin)

Cập nhật phiếu - thường dùng để đổi status.

```http
PUT /api/v1.0/ticket/:id
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body (tất cả fields optional):**

```json
{
  "website": "ecommerce",
  "full_name": "Nguyễn Văn A",
  "phone_number": "0901234567",
  "email": "user@example.com",
  "message": "Tôi muốn tư vấn về sản phẩm",
  "status": "Processing"
}
```

**Common Use Cases:**

```json
# Chuyển sang đang xử lý
{"status": "Processing"}

# Hoàn thành
{"status": "Completed"}

# Hủy phiếu
{"status": "Cancelled"}

# Cập nhật thông tin
{"full_name": "Nguyễn Văn B", "phone_number": "0912345678"}
```

**Validation:**
- `phone_number`: Nếu có, phải đúng format VN
- `email`: Nếu có, phải đúng format email
- `status`: Phải là một trong `New`, `Processing`, `Completed`, `Cancelled`

**Response 200:**

```json
{
  "status": "success",
  "message": "Success",
  "responseData": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "status": "Processing",
    "updated_at": "2026-04-28T10:00:00.000Z",
    "updated_by": "admin-user-id"
  }
}
```

---

### 5. Delete Ticket (Admin)

```http
DELETE /api/v1.0/ticket/:id
Authorization: Bearer <token>
```

**Response 200:**

```json
{
  "status": "success",
  "message": "Successfully delete item",
  "responseData": true
}
```

---

## Frontend Implementation Guide

### 1. Landing Page Contact Form

```javascript
// React example
async function submitContactForm(formData) {
  const response = await fetch('/api/v1.0/ticket', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      website: 'ecommerce', // Identify landing page
      full_name: formData.name,
      phone_number: formData.phone,
      email: formData.email,
      message: formData.message,
      status: 'New'
    }),
  });
  
  if (!response.ok) {
    const error = await response.json();
    // Handle validation errors
    console.error(error.violation);
    return;
  }
  
  return await response.json();
}
```

### 2. Phone Input Component (Vietnam)

```javascript
function PhoneInput({ value, onChange, error }) {
  const formatPhone = (input) => {
    // Remove non-numeric except +
    let cleaned = input.replace(/[^0-9+]/g, '');
    
    // Auto-format
    if (cleaned.startsWith('0')) {
      return cleaned.slice(0, 10); // Max 10 digits
    } else if (cleaned.startsWith('+84')) {
      return cleaned.slice(0, 12); // +84 + 9 digits
    } else if (cleaned.startsWith('84')) {
      return cleaned.slice(0, 11); // 84 + 9 digits
    }
    
    return cleaned;
  };
  
  return (
    <input
      type="tel"
      value={value}
      onChange={(e) => onChange(formatPhone(e.target.value))}
      placeholder="0901234567"
    />
  );
}
```

### 3. Admin Ticket Dashboard

```javascript
// Fetch tickets with filters
async function getTickets(filters = {}, page = 1) {
  const query = new URLSearchParams({
    filters: JSON.stringify(filters),
    sortField: 'created_at',
    sortOrder: 'DESC',
    page: String(page),
    pageSize: '20'
  });
  
  const response = await fetch(
    `/api/v1.0/ticket?${query}`,
    {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    }
  );
  
  return await response.json();
}

// Update status
async function updateTicketStatus(ticketId, status) {
  const response = await fetch(`/api/v1.0/ticket/${ticketId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ status })
  });
  
  return await response.json();
}

// Usage examples
const newTickets = await getTickets({ status: 'New' });
const ecommerceTickets = await getTickets({ website: 'ecommerce' });
const allTickets = await getTickets({}, 1);
```

### 4. Status Badge Component

```javascript
const STATUS_CONFIG = {
  'New': { color: 'blue', label: 'Mới' },
  'Processing': { color: 'yellow', label: 'Đang xử lý' },
  'Completed': { color: 'green', label: 'Hoàn thành' },
  'Cancelled': { color: 'red', label: 'Đã hủy' }
};

function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`badge badge-${config.color}`}>
      {config.label}
    </span>
  );
}
```

---

## Error Codes

| Code | Meaning | Description |
|------|---------|-------------|
| `400` | Bad Request | Validation error - kiểm tra `violation` array |
| `401` | Unauthorized | Thiếu hoặc sai token |
| `404` | Not Found | Ticket ID không tồn tại |
| `409` | Conflict | Dữ liệu trùng lặp (nếu có unique constraint) |
| `500` | Server Error | Lỗi server - liên hệ backend |

---

## Quick Reference

```bash
# Create ticket (public)
POST /api/v1.0/ticket
Body: { website, full_name, phone_number, email?, message, status? }

# List tickets (admin)
GET /api/v1.0/ticket?filters={"website":"ecommerce"}&page=1&pageSize=20

# Get single ticket (admin)
GET /api/v1.0/ticket/:id

# Update status (admin)
PUT /api/v1.0/ticket/:id
Body: { status: "Processing" }

# Delete ticket (admin)
DELETE /api/v1.0/ticket/:id
```
