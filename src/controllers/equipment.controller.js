import pool from "../config/database.js";

// GET /equipment
export async function getAllEquipment(req, res) {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM equipment ORDER BY created_at DESC"
    );

    return res.status(200).json(rows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erro ao buscar equipamentos"
    });
  }
}

// POST /equipment
export async function createEquipment(req, res) {
  const {
    type,
    brand,
    model,
    serial_number,
    mac_address,
    asset_tag,
    status,
    location,
    notes
  } = req.body;

  try {
    const query = `
      INSERT INTO equipment (
        type, brand, model, serial_number,
        mac_address, asset_tag, status, location, notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *;
    `;

    const values = [
      type,
      brand,
      model,
      serial_number,
      mac_address,
      asset_tag,
      status,
      location,
      notes
    ];

    const { rows } = await pool.query(query, values);

    return res.status(201).json(rows[0]);
  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(409).json({
        error: "Número de série já cadastrado"
      });
    }

    return res.status(500).json({
      error: "Erro ao criar equipamento"
    });
  }
}

// DELETE /equipment/:id
export async function deleteEquipment(req, res) {
  const { id } = req.params;

  try {
    const query = `
      DELETE FROM equipment
      WHERE id = $1
      RETURNING *;
    `;

    const values = [id];

    const { rows } = await pool.query(query, values);

    if (rows.length === 0) {
      return res.status(404).json({
        error: "Equipamento não encontrado"
      });
    }

    return res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: "Erro ao deletar equipamento"
    });
  }
}

// PUT /equipment/:id
export async function updateEquipment(req, res ){
  const { id } = req.params;
  const {
    type,
    brand,
    model,
    serial_number,
    mac_address,
    asset_tag,
    status,
    location,
    notes
  } = req.body;
  try {
    const query = `
      UPDATE equipment
      SET type=$1, brand=$2, model=$3, serial_number=$4,
          mac_address=$5, asset_tag=$6, status=$7, location=$8, notes=$9
      WHERE id=$10
      RETURNING *;
    `; 
    const values = [
      type,
      brand,
      model,
      serial_number,
      mac_address,
      asset_tag,
      status,
      location,
      notes,
      id
    ];

    const { rows } =  await pool.query (query, values); 
    if (rows.length === 0) {
      return res.status(404).json({
        error: "Equipamento não encontrado"
      });
    }
    return res.status(200).json(rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "23505") {
      return res.status(409).json({
        error: "Número de série já cadastrado"
      });
    }
    return res.status(500).json({
      error: "Erro ao atualizar equipamento"
    });
  } 
  
}