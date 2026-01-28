const validatorService = require('../services/validator.service');

exports.formatPhone = (req, res) => {
    const { phone, country } = req.body;
    if (!phone) return res.status(400).json({ status: 'error', message: 'Phone number is required' });

    const result = validatorService.formatPhone(phone, country);
    res.status(result.isValid ? 200 : 422).json(result);
};

exports.verifyEmail = (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ status: 'error', message: 'Email is required' });

    const result = validatorService.verifyEmail(email);
    res.status(result.isValid ? 200 : 422).json(result);
};

exports.polishName = (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ status: 'error', message: 'Name is required' });

    const polished = validatorService.polishName(name);
    res.status(200).json({ status: 'success', original: name, polished });
};

exports.batchProcess = (req, res) => {
    const { tasks } = req.body;
    if (!tasks || !Array.isArray(tasks)) {
        return res.status(400).json({ status: 'error', message: 'Tasks array is required' });
    }

    if (tasks.length > 50) {
        return res.status(413).json({ status: 'error', message: 'Batch limit exceeded (Max 50)' });
    }

    const results = tasks.map(task => {
        switch (task.type) {
            case 'phone': return validatorService.formatPhone(task.value, task.country);
            case 'email': return validatorService.verifyEmail(task.value);
            case 'name': return { polished: validatorService.polishName(task.value) };
            default: return { error: 'Unknown task type' };
        }
    });

    res.status(200).json({ status: 'success', results });
};
