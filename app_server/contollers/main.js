/* GET homepage */
const index = (req, res) => {
res.render('index', { title: 'Medican Finder' });
};
module.exports = {
index
};