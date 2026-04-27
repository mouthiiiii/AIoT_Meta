```mermaid
flowchart TD

A[User Login] --> B[AuthStore.login]
B --> C[POST /login]
C --> D[store token in localStorage]

D --> E[Router Guard]

E -->|valid| F[MainLayout]
E -->|invalid| G[Login Page]

F --> H[Topic List]

H --> I[Select Topic]
I --> J[Topic Store setActive]

J --> K[Manage Page]
J --> L[Result Pages]

K --> M[Upload PDF Batch]
M --> N[POST /batch/upload]
N --> O[WebSocket Subscribe]

O --> P[File Status Updates]

K --> Q[Analyze Trigger]
Q --> R[POST /topics/{id}/analyze]

R --> O
```
