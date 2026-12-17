import bcrypt from "bcrypt";

export async function POST(request) {
  try {
    const { action, password, passwordHash } = await request.json();

    if (typeof password !== "string" || password.length < 8 || password.length > 72) {
      return Response.json({ error: "პაროლი უნდა შეიცავდეს 8-72 სიმბოლოს." }, { status: 400 });
    }

    if (action === "register") {
      const hash = await bcrypt.hash(password, 12);
      return Response.json({ passwordHash: hash });
    }

    if (action === "login") {
      if (typeof passwordHash !== "string" || passwordHash.length > 100) {
        return Response.json({ error: "ანგარიშის მონაცემები არასწორია." }, { status: 400 });
      }
      const isMatch = await bcrypt.compare(password, passwordHash);
      if (!isMatch) {
        return Response.json({ error: "მომხმარებლის სახელი ან პაროლი არასწორია." }, { status: 401 });
      }
      return Response.json({ ok: true });
    }

    return Response.json({ error: "მოთხოვნის ტიპი არასწორია." }, { status: 400 });
  } catch {
    return Response.json({ error: "მოთხოვნა ვერ დამუშავდა." }, { status: 400 });
  }
}