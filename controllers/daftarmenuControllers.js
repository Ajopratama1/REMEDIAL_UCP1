const MenuModel = require('../models/daftarmenu');

class DaftarMenuController {
    static async index(req, res) {
        try {
            const menu = await MenuModel.getAll();
            res.render('menu/index', { menu });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async show(req, res) {
        try {
            const menu = await MenuModel.getById(req.params.id);
            if (!menu) {
                return res.status(404).send('Menu tidak ditemukan');
            }
            res.render('menu/show', { menu });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static createForm(req, res) {
        res.render('menu/create');
    }

    static async create(req, res) {
        try {
            await MenuModel.create(req.body);
            res.redirect('/menu');
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async editForm(req, res) {
        try {
            const menu = await MenuModel.getById(req.params.id);
            if (!menu) {
                return res.status(404).send('Menu tidak ditemukan');
            }
            res.render('menu/edit', { menu });
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async update(req, res) {
        try {
            const affectedRows = await MenuModel.update(req.params.id, req.body);
            if (affectedRows === 0) {
                return res.status(404).send('Menu tidak ditemukan');
            }
            res.redirect('/menu');
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }

    static async delete(req, res) {
        try {
            const affectedRows = await MenuModel.delete(req.params.id);
            if (affectedRows === 0) {
                return res.status(404).send('Menu tidak ditemukan');
            }
            res.redirect('/menu');
        } catch (error) {
            console.error(error);
            res.status(500).send('Internal Server Error');
        }
    }
}

module.exports = DaftarMenuController;