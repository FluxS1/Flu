import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ERD in Mermaid format
const erdContent = `
# FLUX STORE - DATABASE ENTITY RELATIONSHIP DIAGRAM (ERD)

## Complete Database Schema

\`\`\`mermaid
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
\`\`\`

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
- \`id\` (Primary Key)
- \`name\` (Unique)
- \`slug\` (Unique, Indexed)
- \`parentId\` (Foreign Key, Indexed)

### Product
- \`id\` (Primary Key)
- \`slug\` (Unique, Indexed)
- \`categoryId\` (Foreign Key, Indexed)
- \`isActive\` (Indexed)
- \`isFeatured\` (Indexed)

### Rating
- \`id\` (Primary Key)
- \`productId\` (Foreign Key, Indexed)
- \`isApproved\` (Indexed)

### Review
- \`id\` (Primary Key)
- \`productId\` (Foreign Key, Indexed)
- \`isApproved\` (Indexed)

### CustomRequest
- \`id\` (Primary Key)
- \`status\` (Indexed)
- \`priority\` (Indexed)
- \`createdAt\` (Indexed)

### Logs
- Indexed on \`timestamp\`, \`entity\`, \`severity\`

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
`;

// Save the ERD documentation
const outputPath = path.join(__dirname, '..', 'docs', 'DATABASE_ERD.md');
const outputDir = path.dirname(outputPath);

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, erdContent);
console.log('✅ ERD documentation generated at:', outputPath);

// Also create a visual SVG representation
const svgErd = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="1400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      .entity { fill: #1e293b; stroke: #0ea5e9; stroke-width: 2; }
      .entity-name { fill: #fff; font-family: Arial, sans-serif; font-size: 16px; font-weight: bold; }
      .attribute { fill: #94a3b8; font-family: Arial, sans-serif; font-size: 12px; }
      .pk { fill: #fbbf24; }
      .fk { fill: #0ea5e9; }
      .relationship { stroke: #d946ef; stroke-width: 2; fill: none; }
    </style>
  </defs>
  
  <text x="600" y="30" text-anchor="middle" class="entity-name" style="font-size: 24px;">FLUX STORE - DATABASE SCHEMA</text>
  
  <!-- Category Entity -->
  <rect x="50" y="80" width="250" height="220" class="entity" rx="5"/>
  <text x="175" y="105" text-anchor="middle" class="entity-name">Category</text>
  <line x1="50" y1="115" x2="300" y2="115" stroke="#0ea5e9" stroke-width="1"/>
  <text x="60" y="135" class="attribute pk">🔑 id (PK)</text>
  <text x="60" y="155" class="attribute">name (UK)</text>
  <text x="60" y="175" class="attribute">slug (UK)</text>
  <text x="60" y="195" class="attribute">description</text>
  <text x="60" y="215" class="attribute fk">parentId (FK)</text>
  <text x="60" y="235" class="attribute">isActive</text>
  <text x="60" y="255" class="attribute">displayOrder</text>
  <text x="60" y="275" class="attribute">timestamps</text>
  
  <!-- Product Entity -->
  <rect x="400" y="80" width="250" height="280" class="entity" rx="5"/>
  <text x="525" y="105" text-anchor="middle" class="entity-name">Product</text>
  <line x1="400" y1="115" x2="650" y2="115" stroke="#0ea5e9" stroke-width="1"/>
  <text x="410" y="135" class="attribute pk">🔑 id (PK)</text>
  <text x="410" y="155" class="attribute">name</text>
  <text x="410" y="175" class="attribute">slug (UK)</text>
  <text x="410" y="195" class="attribute">descriptions</text>
  <text x="410" y="215" class="attribute">features[]</text>
  <text x="410" y="235" class="attribute">price, originalPrice</text>
  <text x="410" y="255" class="attribute">images[]</text>
  <text x="410" y="275" class="attribute fk">categoryId (FK)</text>
  <text x="410" y="295" class="attribute fk">discountId (FK)</text>
  <text x="410" y="315" class="attribute">tags[], isActive</text>
  <text x="410" y="335" class="attribute">isFeatured, viewCount</text>
  
  <!-- Discount Entity -->
  <rect x="750" y="80" width="250" height="200" class="entity" rx="5"/>
  <text x="875" y="105" text-anchor="middle" class="entity-name">Discount</text>
  <line x1="750" y1="115" x2="1000" y2="115" stroke="#0ea5e9" stroke-width="1"/>
  <text x="760" y="135" class="attribute pk">🔑 id (PK)</text>
  <text x="760" y="155" class="attribute">name</text>
  <text x="760" y="175" class="attribute">type (PERCENTAGE/FIXED)</text>
  <text x="760" y="195" class="attribute">value</text>
  <text x="760" y="215" class="attribute">startDate, endDate</text>
  <text x="760" y="235" class="attribute">isActive</text>
  <text x="760" y="255" class="attribute">timestamps</text>
  
  <!-- Rating Entity -->
  <rect x="50" y="400" width="250" height="180" class="entity" rx="5"/>
  <text x="175" y="425" text-anchor="middle" class="entity-name">Rating</text>
  <line x1="50" y1="435" x2="300" y2="435" stroke="#0ea5e9" stroke-width="1"/>
  <text x="60" y="455" class="attribute pk">🔑 id (PK)</text>
  <text x="60" y="475" class="attribute fk">productId (FK)</text>
  <text x="60" y="495" class="attribute">customerName</text>
  <text x="60" y="515" class="attribute">customerEmail</text>
  <text x="60" y="535" class="attribute">rating (1-5)</text>
  <text x="60" y="555" class="attribute">isApproved</text>
  
  <!-- Review Entity -->
  <rect x="400" y="400" width="250" height="200" class="entity" rx="5"/>
  <text x="525" y="425" text-anchor="middle" class="entity-name">Review</text>
  <line x1="400" y1="435" x2="650" y2="435" stroke="#0ea5e9" stroke-width="1"/>
  <text x="410" y="455" class="attribute pk">🔑 id (PK)</text>
  <text x="410" y="475" class="attribute fk">productId (FK)</text>
  <text x="410" y="495" class="attribute">customerName</text>
  <text x="410" y="515" class="attribute">customerEmail</text>
  <text x="410" y="535" class="attribute">title, content</text>
  <text x="410" y="555" class="attribute">rating (1-5)</text>
  <text x="410" y="575" class="attribute">isApproved</text>
  
  <!-- CustomRequest Entity -->
  <rect x="750" y="400" width="250" height="220" class="entity" rx="5"/>
  <text x="875" y="425" text-anchor="middle" class="entity-name">CustomRequest</text>
  <line x1="750" y1="435" x2="1000" y2="435" stroke="#0ea5e9" stroke-width="1"/>
  <text x="760" y="455" class="attribute pk">🔑 id (PK)</text>
  <text x="760" y="475" class="attribute">customerName/Email</text>
  <text x="760" y="495" class="attribute">telegram, instagram</text>
  <text x="760" y="515" class="attribute">subject, description</text>
  <text x="760" y="535" class="attribute">status, priority</text>
  <text x="760" y="555" class="attribute">notes</text>
  <text x="760" y="575" class="attribute">timestamps</text>
  
  <!-- Admin & Logs Entities -->
  <rect x="50" y="700" width="180" height="140" class="entity" rx="5"/>
  <text x="140" y="725" text-anchor="middle" class="entity-name">AdminCredentials</text>
  <line x1="50" y1="735" x2="230" y2="735" stroke="#0ea5e9" stroke-width="1"/>
  <text x="60" y="755" class="attribute pk">🔑 id (PK)</text>
  <text x="60" y="775" class="attribute">accessCode (UK)</text>
  <text x="60" y="795" class="attribute">isActive</text>
  <text x="60" y="815" class="attribute">lastUsedAt</text>
  
  <rect x="280" y="700" width="180" height="140" class="entity" rx="5"/>
  <text x="370" y="725" text-anchor="middle" class="entity-name">ActivityLog</text>
  <line x1="280" y1="735" x2="460" y2="735" stroke="#0ea5e9" stroke-width="1"/>
  <text x="290" y="755" class="attribute pk">🔑 id (PK)</text>
  <text x="290" y="775" class="attribute">action, entity</text>
  <text x="290" y="795" class="attribute">entityId, details</text>
  <text x="290" y="815" class="attribute">ipAddress, timestamp</text>
  
  <rect x="510" y="700" width="180" height="140" class="entity" rx="5"/>
  <text x="600" y="725" text-anchor="middle" class="entity-name">SecurityLog</text>
  <line x1="510" y1="735" x2="690" y2="735" stroke="#0ea5e9" stroke-width="1"/>
  <text x="520" y="755" class="attribute pk">🔑 id (PK)</text>
  <text x="520" y="775" class="attribute">event, severity</text>
  <text x="520" y="795" class="attribute">ipAddress, details</text>
  <text x="520" y="815" class="attribute">timestamp</text>
  
  <rect x="740" y="700" width="180" height="120" class="entity" rx="5"/>
  <text x="830" y="725" text-anchor="middle" class="entity-name">SiteSettings</text>
  <line x1="740" y1="735" x2="920" y2="735" stroke="#0ea5e9" stroke-width="1"/>
  <text x="750" y="755" class="attribute pk">🔑 id (PK)</text>
  <text x="750" y="775" class="attribute">key (UK)</text>
  <text x="750" y="795" class="attribute">value, category</text>
  
  <!-- Relationships -->
  <path d="M 300 180 L 400 180" class="relationship" marker-end="url(#arrowhead)"/>
  <text x="340" y="170" class="attribute">contains</text>
  
  <path d="M 650 180 L 750 180" class="relationship" marker-end="url(#arrowhead)"/>
  <text x="690" y="170" class="attribute">has discount</text>
  
  <path d="M 525 360 L 525 400" class="relationship" marker-end="url(#arrowhead)"/>
  <text x="530" y="385" class="attribute">has reviews</text>
  
  <path d="M 450 360 L 175 400" class="relationship" marker-end="url(#arrowhead)"/>
  <text x="300" y="385" class="attribute">has ratings</text>
  
  <defs>
    <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
      <polygon points="0 0, 10 3, 0 6" fill="#d946ef" />
    </marker>
  </defs>
  
  <text x="600" y="1380" text-anchor="middle" class="attribute" style="font-size: 14px;">
    Flux Store © 2026 - Complete Database Schema
  </text>
</svg>`;

const svgPath = path.join(__dirname, '..', 'docs', 'DATABASE_ERD.svg');
fs.writeFileSync(svgPath, svgErd);
console.log('✅ ERD diagram (SVG) generated at:', svgPath);

console.log('\n📊 ERD Generation Complete!');
console.log('Files created:');
console.log('  - docs/DATABASE_ERD.md (Mermaid documentation)');
console.log('  - docs/DATABASE_ERD.svg (Visual diagram)');
