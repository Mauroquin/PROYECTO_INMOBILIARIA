import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const leads = await sql`
      SELECT 
        leads.*,
        properties.title as property_title,
        properties.city as property_city
      FROM leads
      LEFT JOIN properties ON leads.property_id = properties.id
      ORDER BY leads.created_at DESC
    `;
    return Response.json(leads);
  } catch (error) {
    console.error("Error fetching leads:", error);
    return Response.json(
      { error: "No se pudieron obtener los leads" },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { property_id, name, email, phone, message } = body;

    const result = await sql`
      INSERT INTO leads (property_id, name, email, phone, message)
      VALUES (${property_id}, ${name}, ${email}, ${phone}, ${message})
      RETURNING *
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error creating lead:", error);
    return Response.json(
      { error: "No se pudo registrar el contacto" },
      { status: 500 },
    );
  }
}
