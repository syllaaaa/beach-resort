import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, checkIn, checkOut, guests } = body;
  if (!name || !email || !checkIn || !checkOut || !guests) {
    return NextResponse.json({ error: "All booking fields are required." }, { status: 400 });
  }
  if (new Date(checkOut) <= new Date(checkIn)) {
    return NextResponse.json({ error: "Check-out must be after check-in." }, { status: 400 });
  }
  try {
    await getDb().execute(
      "INSERT INTO bookings (name, email, check_in, check_out, guests) VALUES (?, ?, ?, ?, ?)",
      [name, email, checkIn, checkOut, guests]
    );
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Booking insert failed", error);
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
    const errorMessage =
      code === "ER_NO_SUCH_TABLE"
        ? "The bookings table does not exist. Run sql/schema.sql in the funtasea database."
        : code === "ER_BAD_DB_ERROR"
          ? "The funtasea database does not exist. Create it, then run sql/schema.sql."
          : code === "ER_ACCESS_DENIED_ERROR"
            ? "MySQL rejected the configured username or password. Check .env.local."
            : "Unable to save booking inquiry. Check the terminal for the database error.";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
