# Address API Spec

## Create Address

Endpoint : POST /api/contacts/:contactId/addresses

Headers :
- Authorization: token

Request Body :

```json
{
    "street" : "Rohma Rifqi",
    "city" : "Pamungkas",
    "province" : "pamungkas@example.com",
    "country" : "089477896253",
    "postal_code" : "089477896253",
}

Response Body :

```json
{
    "data" : {
        "id" : 1,
        "street" : "Rohma Rifqi",
        "city" : "Pamungkas",
        "province" : "pamungkas@example.com",
        "country" : "089477896253",
        "postal_code" : "089477896253",
    }
}

## Get Address

Endpoint : GET /api/contacts/:contactId/addresses/:addressId

Headers :
- Authorization: token

Response Body :

```json
{
    "data" : {
        "id" : 1,
        "street" : "Rohma Rifqi",
        "city" : "Pamungkas",
        "province" : "pamungkas@example.com",
        "country" : "089477896253",
        "postal_code" : "089477896253",
    }
}

## Update Address

Endpoint : PUT /api/contacts/:contactId/addresses/:addressId

Headers :
- Authorization: token

Request Body :

```json
{
    "street" : "Rohma Rifqi",
    "city" : "Pamungkas",
    "province" : "pamungkas@example.com",
    "country" : "089477896253",
    "postal_code" : "089477896253",
}

Response Body :

```json
{
    "data" : {
        "id" : 1,
        "street" : "Rohma Rifqi",
        "city" : "Pamungkas",
        "province" : "pamungkas@example.com",
        "country" : "089477896253",
        "postal_code" : "089477896253",
    }
}

## Remove Address

Endpoint : DELETE /api/contacts/:contactId/addresses/:addressId

Headers :
- Authorization: token

Response Body :

```json
{
    "data" : true
}

## List Address

Endpoint : POST /api/contacts/:contactId/addresses

Headers :
- Authorization: token

Response Body :

```json
{
    "data" : [
        {
            "id" : 1,
            "street" : "Rohma Rifqi",
            "city" : "Pamungkas",
            "province" : "pamungkas@example.com",
            "country" : "089477896253",
            "postal_code" : "089477896253",
        },
        {
            "id" : 2,
            "street" : "Rohma Rifqi",
            "city" : "Pamungkas",
            "province" : "pamungkas@example.com",
            "country" : "089477896253",
            "postal_code" : "089477896253",
        },
        {
            "id" : 3,
            "street" : "Rohma Rifqi",
            "city" : "Pamungkas",
            "province" : "pamungkas@example.com",
            "country" : "089477896253",
            "postal_code" : "089477896253",
        }
    ]

}