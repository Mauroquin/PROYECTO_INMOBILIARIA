import sql from "@/app/api/utils/sql";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const result = await sql`SELECT * FROM properties WHERE id = ${id}`;

    if (result.length === 0) {
      return Response.json(
        { error: "Propiedad no encontrada" },
        { status: 404 },
      );
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error fetching property:", error);
    return Response.json(
      { error: "Error al obtener la propiedad" },
      { status: 500 },
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = params;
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
      featured,
    } = body;

    const result = await sql`
      UPDATE properties SET
        title = ${title},
        description = ${description},
        price = ${price},
        type = ${type},
        category = ${category},
        city = ${city},
        neighborhood = ${neighborhood},
        bedrooms = ${bedrooms},
        bathrooms = ${bathrooms},
        area = ${area},
        images = ${images},
        owner_name = ${owner_name},
        owner_phone = ${owner_phone},
        owner_email = ${owner_email},
        featured = ${featured}
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json(
        { error: "Propiedad no encontrada" },
        { status: 404 },
      );
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error("Error updating property:", error);
    return Response.json(
      { error: "Error al actualizar la propiedad" },
      { status: 500 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const result =
      await sql`DELETE FROM properties WHERE id = ${id} RETURNING *`;

    if (result.length === 0) {
      return Response.json(
        { error: "Propiedad no encontrada" },
        { status: 404 },
      );
    }

    return Response.json({ message: "Propiedad eliminada exitosamente" });
  } catch (error) {
    console.error("Error deleting property:", error);
    return Response.json(
      { error: "Error al eliminar la propiedad" },
      { status: 500 },
    );
  }
}
