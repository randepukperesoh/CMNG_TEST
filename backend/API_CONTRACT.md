# Info Map API Contract

This file is intended for a frontend agent or frontend developer.

## Base URL

Local Docker backend:

```text
http://localhost:8000
```

API prefix:

```text
/api/v1
```

## Authentication

All API routes require an API key header.

Default development key from `app/.env_template`:

```http
X-API-Key: 1
```

Example:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/organizations?organization_id=1"
```

If the header is missing or wrong, the backend returns:

```json
{
  "detail": "Неправильный API ключ"
}
```

## Common Errors

```text
401 Unauthorized
```

Missing or invalid `X-API-Key`.

```text
404 Not Found
```

No matching organization/building/activity was found.

```text
422 Unprocessable Entity
```

Required query/path parameter is missing or has an invalid type.

## Important Frontend Note

The backend currently does not configure CORS middleware. A browser frontend running on another origin, for example `http://localhost:5173`, may be blocked by CORS.

Use one of these approaches:

- add CORS middleware to the FastAPI app;
- use a frontend dev-server proxy;
- serve frontend and backend from the same origin.

## Data Shapes

### BuildingRead

```ts
type BuildingRead = {
  id: number;
  address: string;
  latitude: number;
  longitude: number;
};
```

### ActivityRead

```ts
type ActivityRead = {
  id: number;
  name: string;
  parent_id: number | null;
  children: ActivityRead[];
};
```

### OrganizationPhone

```ts
type OrganizationPhone = {
  phone_number: string;
};
```

### OrganizationRead

```ts
type OrganizationRead = {
  id: number;
  name: string;
  phones: OrganizationPhone[];
  activities: ActivityRead[];
};
```

### OrganizationWithBuilding

```ts
type OrganizationWithBuilding = OrganizationRead & {
  building: BuildingRead;
};
```

## Endpoints

### Get Organization By ID

```http
GET /api/v1/organizations?organization_id={organizationId}
```

Returns one organization with its building.

Query parameters:

```ts
organization_id: number; // required
```

Response:

```ts
OrganizationWithBuilding;
```

Example:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/organizations?organization_id=1"
```

Example response:

```json
{
  "name": "ООО \"Рога и Копыта\"",
  "phones": [{ "phone_number": "2-222-222" }, { "phone_number": "3-333-333" }],
  "activities": [
    {
      "id": 2,
      "name": "Мясная продукция",
      "parent_id": 1,
      "children": [
        {
          "id": 6,
          "name": "Колбасы",
          "parent_id": 2,
          "children": [
            {
              "id": 7,
              "name": "Сыро-копченые",
              "parent_id": 6,
              "children": [
                {
                  "id": 8,
                  "name": "Венская",
                  "parent_id": 7,
                  "children": []
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "id": 1,
  "building": {
    "address": "ул. Блюхера, 32/1",
    "latitude": 55.7522,
    "longitude": 37.6156,
    "id": 1
  }
}
```

### Get Organizations By Building

```http
GET /api/v1/organizations/by-building/{buildingId}
```

Returns organizations located in a specific building.

Path parameters:

```ts
buildingId: number; // required
```

Response:

```ts
type BuildingOrganizationsResponse = {
  building_id: number;
  organizations: OrganizationRead[];
};
```

Example:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/organizations/by-building/1"
```

### Get Organizations By Activity ID

```http
GET /api/v1/organizations/by-activity/{activityId}
```

Returns organizations linked to a specific activity id.

Path parameters:

```ts
activityId: number; // required
```

Response:

```ts
type ActivityOrganizationsResponse = {
  activity_id: number;
  organizations: OrganizationRead[];
};
```

Example:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/organizations/by-activity/3"
```

### Search Organizations By Activity Name

```http
GET /api/v1/organizations/by-activity/search?name={activityName}
```

Finds an activity by exact case-insensitive name and returns organizations for that activity and its child activities up to depth 3.

Query parameters:

```ts
name: string; // required
```

Response:

```ts
OrganizationWithBuilding[]
```

Example:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/organizations/by-activity/search?name=Еда"
```

### Search Organizations By Name

```http
GET /api/v1/organizations/search?name={organizationName}
```

Searches organizations by partial, case-insensitive name match.

Query parameters:

```ts
name: string; // required
```

Response:

```ts
OrganizationWithBuilding[]
```

Example:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/organizations/search?name=Колбасы"
```

### Search Buildings And Organizations By Area

```http
GET /api/v1/buildings/search_area
```

Returns buildings and their organizations. All query parameters are optional.

If called with no query parameters, this endpoint returns all buildings and all organizations attached to those buildings.

Circle search parameters:

```ts
lat: number; // optional
lng: number; // optional
radius: number; // optional, kilometers
```

Rectangle search parameters:

```ts
lat_min: number; // optional
lat_max: number; // optional
lng_min: number; // optional
lng_max: number; // optional
```

Behavior:

- if all rectangle parameters are provided, the backend first filters buildings by rectangle;
- otherwise it starts from all buildings;
- if `lat`, `lng`, and `radius` are all provided, it additionally filters by circle radius;
- if no filters are provided, it returns everything.

Response:

```ts
type BuildingsAndOrganizationsResponse = {
  buildings: BuildingRead[];
  organizations: OrganizationWithBuilding[];
};
```

Examples:

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/buildings/search_area"
```

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/buildings/search_area?lat=55.7522&lng=37.6156&radius=10"
```

```bash
curl -H "X-API-Key: 1" "http://localhost:8000/api/v1/buildings/search_area?lat_min=55&lat_max=56&lng_min=37&lng_max=38"
```

## Endpoint Summary For Client Code

```ts
const API_BASE_URL = "http://localhost:8000/api/v1";
const API_HEADERS = {
  "X-API-Key": "1",
};

// GET `${API_BASE_URL}/organizations?organization_id=${id}`
// GET `${API_BASE_URL}/organizations/by-building/${buildingId}`
// GET `${API_BASE_URL}/organizations/by-activity/${activityId}`
// GET `${API_BASE_URL}/organizations/by-activity/search?name=${encodeURIComponent(activityName)}`
// GET `${API_BASE_URL}/organizations/search?name=${encodeURIComponent(orgName)}`
// GET `${API_BASE_URL}/buildings/search_area`
// GET `${API_BASE_URL}/buildings/search_area?lat=${lat}&lng=${lng}&radius=${radius}`
// GET `${API_BASE_URL}/buildings/search_area?lat_min=${latMin}&lat_max=${latMax}&lng_min=${lngMin}&lng_max=${lngMax}`
```
