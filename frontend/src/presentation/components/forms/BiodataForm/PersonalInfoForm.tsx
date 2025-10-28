import React from "react";

interface PersonalInfoFormProps {
  data: any;
  onChange: (data: any) => void;
  positions: any[];
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({
  data,
  onChange,
  positions,
}) => {
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    onChange({
      ...data,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          <i className="bi bi-person-circle me-2"></i>
          DATA PRIBADI PELAMAR
        </h5>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {/* Posisi yang Dilamar */}
          <div className="col-md-12">
            <label className="form-label">
              1. POSISI YANG DILAMAR <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              name="posisiDilamar"
              value={data.posisiDilamar || ""}
              onChange={handleChange}
              required
            >
              <option value="">Pilih Posisi</option>
              {Array.isArray(positions) &&
                positions.map((position: any) => (
                  <option key={position.id} value={position.namaPosisi}>
                    {position.namaPosisi}
                  </option>
                ))}
            </select>
          </div>

          {/* Nama */}
          <div className="col-md-12">
            <label className="form-label">
              2. NAMA <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              name="nama"
              value={data.nama || ""}
              onChange={handleChange}
              required
              placeholder="Nama lengkap"
            />
          </div>

          {/* No. KTP */}
          <div className="col-md-12">
            <label className="form-label">
              3. NO. KTP <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              name="noKtp"
              value={data.noKtp || ""}
              onChange={handleChange}
              required
              maxLength={16}
              placeholder="16 digit nomor KTP"
            />
            <div className="form-text">Masukkan 16 digit nomor KTP</div>
          </div>

          {/* Tempat, Tanggal Lahir */}
          <div className="col-md-12">
            <label className="form-label">
              4. TEMPAT, TANGGAL LAHIR <span className="text-danger">*</span>
            </label>
            <div className="row g-2">
              <div className="col-6">
                <input
                  type="text"
                  className="form-control"
                  name="tempatLahir"
                  placeholder="Tempat Lahir"
                  value={data.tempatLahir || ""}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-6">
                <input
                  type="date"
                  className="form-control"
                  name="tanggalLahir"
                  value={data.tanggalLahir || ""}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Jenis Kelamin */}
          <div className="col-md-12">
            <label className="form-label">
              5. JENIS KELAMIN <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              name="jenisKelamin"
              value={data.jenisKelamin || ""}
              onChange={handleChange}
              required
            >
              <option value="">Pilih</option>
              <option value="LAKI-LAKI">LAKI-LAKI</option>
              <option value="PEREMPUAN">PEREMPUAN</option>
            </select>
          </div>

          {/* Agama */}
          <div className="col-md-12">
            <label className="form-label">
              6. AGAMA <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              name="agama"
              value={data.agama || ""}
              onChange={handleChange}
              required
            >
              <option value="">Pilih</option>
              <option value="Islam">Islam</option>
              <option value="Kristen">Kristen</option>
              <option value="Katolik">Katolik</option>
              <option value="Hindu">Hindu</option>
              <option value="Buddha">Buddha</option>
              <option value="Konghucu">Konghucu</option>
            </select>
          </div>

          {/* Golongan Darah */}
          <div className="col-md-12">
            <label className="form-label">7. GOLONGAN DARAH</label>
            <select
              className="form-select"
              name="golonganDarah"
              value={data.golonganDarah || ""}
              onChange={handleChange}
            >
              <option value="">Pilih</option>
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="AB">AB</option>
              <option value="O">O</option>
            </select>
          </div>

          {/* Status */}
          <div className="col-md-12">
            <label className="form-label">
              8. STATUS <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              name="status"
              value={data.status || ""}
              onChange={handleChange}
              required
            >
              <option value="">Pilih</option>
              <option value="Belum Menikah">Belum Menikah</option>
              <option value="Menikah">Menikah</option>
              <option value="Cerai">Cerai</option>
            </select>
          </div>

          {/* Alamat KTP */}
          <div className="col-12">
            <label className="form-label">
              9. ALAMAT KTP <span className="text-danger">*</span>
            </label>
            <textarea
              className="form-control"
              name="alamatKtp"
              rows={3}
              value={data.alamatKtp || ""}
              onChange={handleChange}
              required
              placeholder="Alamat lengkap sesuai KTP"
            />
          </div>

          {/* Alamat Tinggal */}
          <div className="col-12">
            <label className="form-label">
              10. ALAMAT TINGGAL <span className="text-danger">*</span>
            </label>
            <textarea
              className="form-control"
              name="alamatTinggal"
              rows={3}
              value={data.alamatTinggal || ""}
              onChange={handleChange}
              required
              placeholder="Alamat tempat tinggal saat ini"
            />
            <div className="form-check mt-2">
              <input
                className="form-check-input"
                type="checkbox"
                id="sameAsKtp"
                onChange={(e) => {
                  if (e.target.checked) {
                    onChange({ ...data, alamatTinggal: data.alamatKtp });
                  }
                }}
              />
              <label className="form-check-label" htmlFor="sameAsKtp">
                Sama dengan alamat KTP
              </label>
            </div>
          </div>

          {/* Email */}
          <div className="col-md-12">
            <label className="form-label">
              11. EMAIL <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={data.email || ""}
              onChange={handleChange}
              required
              placeholder="email@example.com"
            />
          </div>

          {/* No. Telp */}
          <div className="col-md-12">
            <label className="form-label">
              12. NO. TELP <span className="text-danger">*</span>
            </label>
            <input
              type="tel"
              className="form-control"
              name="noTelp"
              value={data.noTelp || ""}
              onChange={handleChange}
              required
              placeholder="08xxxxxxxxxx"
            />
          </div>

          {/* Kontak Darurat */}
          <div className="col-md-12">
            <label className="form-label">
              13. ORANG TERDEKAT YANG DAPAT DIHUBUNGI{" "}
              <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              name="kontakDaruratNama"
              placeholder="Nama kontak darurat"
              value={data.kontakDaruratNama || ""}
              onChange={handleChange}
              required
            />
          </div>

          {/* Hubungan Kontak Darurat */}
          <div className="col-md-12">
            <label className="form-label">
              HUBUNGAN <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              name="kontakDaruratHubungan"
              placeholder="Contoh: Orang Tua, Saudara, dll"
              value={data.kontakDaruratHubungan || ""}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>
    </div>
  );
};
