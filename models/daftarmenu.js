const db = require('../config/database');

class MenuModel {
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM menu');
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.query('SELECT * FROM menu WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(menu) {
        const { nama, harga, deskripsi } = menu;
        const [result] = await db.query(
            'INSERT INTO menu (nama, harga, deskripsi) VALUES (?, ?, ?)',
            [nama, harga, deskripsi]
        );
        return result.insertId;
    }

    static async update(id, menu) {
        const { nama, harga, deskripsi } = menu;
        const [result] = await db.query(
            'UPDATE menu SET nama = ?, harga = ?, deskripsi = ? WHERE id = ?',
            [nama, harga, deskripsi, id]
        );
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await db.query('DELETE FROM menu WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = MenuModel;