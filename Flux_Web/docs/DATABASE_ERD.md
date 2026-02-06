
# FLUX STORE - DATABASE ENTITY RELATIONSHIP DIAGRAM (ERD)

## Complete Database Schema

```mermaid
erDiagram
    Category ||--o{ Category : "has subcategories"
    Category ||--o{ Product : contains
    Product }o--|| Category : "belongs to"
    Product }o--o| Discount : "has discount"
    Product ||--o{ Rating : receives
    Product ||--o{ Review : receives
    Discount ||--o{ Product : applies_to
    
    Category {
        uuid id PK
        string name UK
        string slug UK
        string description
        string image
        uuid parentId FK
        boolean isActive
        int displayOrder
        datetime createdAt
        datetime updatedAt
    }
    
    Product {
        uuid id PK
        string name
        string slug UK
        string shortDescription
        string fullDescription
        string_array features
        decimal price
        decimal originalPrice
        string_array images
        uuid categoryId FK
        string_array tags
        boolean isActive
        boolean isFeatured
        int viewCount
        uuid discountId FK
        datetime createdAt
        datetime updatedAt
    }
    
    Discount {
        uuid id PK
        string name
        string type
        decimal value
        datetime startDate
        datetime endDate
        boolean isActive
        datetime createdAt
        datetime updatedAt
    }
    
    Rating {
        uuid id PK
        uuid productId FK
        string customerName
        string customerEmail
        int rating
        boolean isApproved
        datetime createdAt
    }
    
    Review {
        uuid id PK
        uuid productId FK
        string customerName
        string customerEmail
        string title
        string content
        int rating
        boolean isApproved
        datetime createdAt
        datetime updatedAt
    }
    
    CustomRequest {
        uuid id PK
        string customerName
        string customerEmail
        string telegram
        string instagram
        string subject
        string description
        string status
        string priority
        string notes
        datetime createdAt
        datetime updatedAt
    }
    
    SiteSettings {
        uuid id PK
        string key UK
        string value
        string category
        string description
        datetime updatedAt
    }
    
    ActivityLog {
        uuid id PK
        string action
        string entity
        uuid entityId
        string details
        string ipAddress
        string userAgent
        datetime timestamp
    }
    
    SecurityLog {
        uuid id PK
        string event
        string severity
        string ipAddress
        string userAgent
        string details
        datetime timestamp
    }
    
    AdminCredentials {
        uuid id PK
        string accessCode UK
        boolean isActive
        datetime lastUsedAt
        datetime createdAt
        datetime updatedAt
    }
```

## Relationships Explained

### Category Relationships
- **Self-referential**: Categories can have parent categories (hierarchical structure)
- **One-to-Many with Products**: One category contains multiple products

### Product Relationships
- **Many-to-One with Category**: Each product belongs to one category
- **Many-to-One with Discount**: Products can have one active discount
- **One-to-Many with Ratings**: Products receive multiple ratings
- **One-to-Many with Reviews**: Products receive multiple reviews

### Discount Relationships
- **One-to-Many with Products**: One discount can apply to multiple products

### Independent Entities
- **CustomRequest**: Standalone entity for custom requests
- **SiteSettings**: Global configuration settings
- **ActivityLog**: System activity tracking
- **SecurityLog**: Security event monitoring
- **AdminCredentials**: Admin authentication

## Indexes

### Category
- `id` (Primary Key)
- `name` (Unique)
- `slug` (Unique, Indexed)
- `parentId` (Foreign Key, Indexed)

### Product
- `id` (Primary Key)
- `slug` (Unique, Indexed)
- `categoryId` (Foreign Key, Indexed)
- `isActive` (Indexed)
- `isFeatured` (Indexed)

### Rating
- `id` (Primary Key)
- `productId` (Foreign Key, Indexed)
- `isApproved` (Indexed)

### Review
- `id` (Primary Key)
- `productId` (Foreign Key, Indexed)
- `isApproved` (Indexed)

### CustomRequest
- `id` (Primary Key)
- `status` (Indexed)
- `priority` (Indexed)
- `createdAt` (Indexed)

### Logs
- Indexed on `timestamp`, `entity`, `severity`

## Cascade Delete Rules

- Deleting a **Category** cascades to:
  - All child categories
  - All products in that category

- Deleting a **Product** cascades to:
  - All ratings for that product
  - All reviews for that product

- Deleting a **Discount** sets product.discountId to NULL (SetNull)

## Data Types

- **uuid**: Unique identifiers (Primary Keys)
- **string**: Text fields (varchar)
- **string_array**: Array of strings (PostgreSQL array type)
- **decimal**: Precise numeric values (prices)
- **int**: Integer values (ratings, counts)
- **boolean**: True/false flags
- **datetime**: Timestamp fields

## Security Features

- Admin access controlled via **AdminCredentials**
- All admin actions logged in **ActivityLog**
- Security events tracked in **SecurityLog**
- IP address and user agent tracking
- Access code encryption recommended in production
