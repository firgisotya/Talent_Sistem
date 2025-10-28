-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'user',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Biodata" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "posisiDilamar" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "noKtp" TEXT NOT NULL,
    "tempatLahir" TEXT NOT NULL,
    "tanggalLahir" TIMESTAMP(3) NOT NULL,
    "jenisKelamin" TEXT NOT NULL,
    "agama" TEXT NOT NULL,
    "golonganDarah" TEXT,
    "status" TEXT NOT NULL,
    "alamatKtp" TEXT NOT NULL,
    "alamatTinggal" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "noTelp" TEXT NOT NULL,
    "kontakDaruratNama" TEXT NOT NULL,
    "kontakDaruratHubungan" TEXT NOT NULL,
    "bersediaDitempatkan" BOOLEAN NOT NULL,
    "penghasilanDiharapkan" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Biodata_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PendidikanTerakhir" (
    "id" TEXT NOT NULL,
    "biodataId" TEXT NOT NULL,
    "jenjangPendidikan" TEXT NOT NULL,
    "namaInstitusi" TEXT NOT NULL,
    "jurusan" TEXT,
    "tahunLulus" TEXT NOT NULL,
    "ipk" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PendidikanTerakhir_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RiwayatPelatihan" (
    "id" TEXT NOT NULL,
    "biodataId" TEXT NOT NULL,
    "namaKursus" TEXT NOT NULL,
    "sertifikat" BOOLEAN NOT NULL,
    "tahun" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RiwayatPelatihan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RiwayatPekerjaan" (
    "id" TEXT NOT NULL,
    "biodataId" TEXT NOT NULL,
    "namaPerusahaan" TEXT NOT NULL,
    "posisiTerakhir" TEXT NOT NULL,
    "pendapatanTerakhir" INTEGER NOT NULL,
    "tahun" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "RiwayatPekerjaan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Skill" (
    "id" TEXT NOT NULL,
    "biodataId" TEXT NOT NULL,
    "namaSkill" TEXT NOT NULL,
    "deskripsi" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Skill_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Position" (
    "id" TEXT NOT NULL,
    "namaPosisi" TEXT NOT NULL,
    "deskripsi" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Position_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TingkatPendidikan" (
    "id" TEXT NOT NULL,
    "namaJenjang" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TingkatPendidikan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Biodata_userId_key" ON "Biodata"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Biodata_noKtp_key" ON "Biodata"("noKtp");

-- CreateIndex
CREATE UNIQUE INDEX "Position_namaPosisi_key" ON "Position"("namaPosisi");

-- CreateIndex
CREATE UNIQUE INDEX "TingkatPendidikan_namaJenjang_key" ON "TingkatPendidikan"("namaJenjang");

-- AddForeignKey
ALTER TABLE "Biodata" ADD CONSTRAINT "Biodata_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PendidikanTerakhir" ADD CONSTRAINT "PendidikanTerakhir_biodataId_fkey" FOREIGN KEY ("biodataId") REFERENCES "Biodata"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RiwayatPelatihan" ADD CONSTRAINT "RiwayatPelatihan_biodataId_fkey" FOREIGN KEY ("biodataId") REFERENCES "Biodata"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RiwayatPekerjaan" ADD CONSTRAINT "RiwayatPekerjaan_biodataId_fkey" FOREIGN KEY ("biodataId") REFERENCES "Biodata"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Skill" ADD CONSTRAINT "Skill_biodataId_fkey" FOREIGN KEY ("biodataId") REFERENCES "Biodata"("id") ON DELETE CASCADE ON UPDATE CASCADE;
