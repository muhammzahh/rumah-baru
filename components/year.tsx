// components/year.tsx
async function getYear() {
  "use cache"; // Memberitahu Next.js untuk menyimpan hasilnya
  return new Date().getFullYear();
}

export async function Year() {
  return <>{await getYear()}</>;
}