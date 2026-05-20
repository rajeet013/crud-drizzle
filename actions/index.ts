"use server";

import { db } from "@/lib/db";
import { users } from "@/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

// ✅ CREATE USER
export async function createUser(formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    const [newUser] = await db
      .insert(users)
      .values({ name, email })
      .returning();

    revalidatePath("/");

    return {
      success: true,
      user: {
        ...newUser,
        createdAt: newUser.createdAt?.toISOString(),
      },
    };
  } catch (error: any) {
    if (error.message.includes("users_email_unique")) {
      return { success: false, error: "Email already exists" };
    }

    return { success: false, error: "Something went wrong" };
  }
}

// ✅ GET ALL USERS
export async function getAllUsers() {
  const data = await db.select().from(users);

  return data.map((user) => ({
    ...user,
    createdAt: user.createdAt?.toISOString(),
    updatedAt: user.updatedAt?.toISOString(),
  }));
}

// ✅ GET USER BY ID
export async function getUserById(id: number) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, id));

  if (!user) return null;

  return {
    ...user,
    createdAt: user.createdAt?.toISOString(),
    updatedAt: user.updatedAt?.toISOString(),
  };
}

// ✅ UPDATE USER
export async function updateUser(id: number, formData: FormData) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const isActive = formData.get("isActive") === "on";

    await db
      .update(users)
      .set({
        name,
        email,
        isActive,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id));

    revalidatePath("/");

    return {
      success: true,
      message: "User updated successfully",
    };
  } catch (error: any) {
    if (error.message.includes("users_email_unique")) {
      return { success: false, error: "Email already exists" };
    }

    return { success: false, error: "Update failed" };
  }
}

// ✅ DELETE USER
export async function deleteUser(id: number) {
  await db.delete(users).where(eq(users.id, id));

  revalidatePath("/");

  return {
    success: true,
    message: "User deleted successfully",
  };
}