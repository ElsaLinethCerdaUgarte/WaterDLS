import { Stack } from "expo-router";
import { useEffect } from "react";
import { runMigrations } from "../database/migrations";

export default function RootLayout() {
  useEffect(() => {
    const setup = async () => {
      try {
        await runMigrations(); // <-- IMPORTANTE: Esperar a que termine
      } catch (error) {
        console.error("❌ Error en migraciones:", error);
      }
    };
    setup();
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}
