import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get("city");
    const type = searchParams.get("type");
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");

    let query = "SELECT * FROM properties WHERE 1=1";
    const values = [];
    let paramIndex = 1;

    if (city) {
      query += ` AND city = $${paramIndex++}`;
      values.push(city);
    }
    if (type) {
      query += ` AND type = $${paramIndex++}`;
      values.push(type);
    }
    if (category) {
      query += ` AND category = $${paramIndex++}`;
      values.push(category);
    }
    if (featured === "true") {
      query += ` AND featured = true`;
    }

    query += " ORDER BY created_at DESC";

    const properties = await sql(query, values);
    return Response.json(properties);
  } catch (error) {
    console.error("Error fetching properties:", error);
    return Response.json(
      { error: "No se pudieron obtener las propiedades" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      price,
      type,
      category,
      city,
      neighborhood,
      bedrooms,
      bathrooms,
      area,
      images,
      owner_name,
      owner_phone,
      owner_email,
    } = body;

    const result = await sql`
      INSERT INTO properties (
        title, description, price, type, category, city, 
        neighborhood, bedrooms, bathrooms, area, images,
        owner_name, owner_phone, owner_email
      ) VALUES (
        ${title}, ${description}, ${price}, ${type}, ${category}, ${city}, 
        ${neighborhood}, ${bedrooms}, ${bathrooms}, ${area}, ${images},
        ${owner_name}, ${owner_phone}, ${owner_email}
      ) RETURNING *
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error creating property:", error);
    return Response.json(
      { error: "No se pudo crear la propiedad" },
      { status: 500 },
    );
  }
}
