let contacts = [];

export async function GET() {
  return Response.json(contacts);
}

export async function POST(req) {
  const body = await req.json();

  const newContact = {
    id: Date.now(),
    name: body.name,
    phone: body.phone,
  };

  contacts.push(newContact);
  return Response.json(newContact);
}

export async function DELETE(req) {
  const body = await req.json();

  contacts = contacts.filter((c) => c.id !== body.id);

  return Response.json({ message: "Deleted Successfully" });
}
