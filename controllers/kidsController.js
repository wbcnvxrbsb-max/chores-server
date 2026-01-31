const bcrypt = require('bcryptjs');

const getAllKids = (req, res) => {
  // Get all kids from database
  // (In a real implementation, this would query the database)
  const kids = [
    { id: 'kid_1', name: 'Emma', avatar_id: 'bear' },
    { id: 'kid_2', name: 'Liam', avatar_id: 'cat' },
    { id: 'kid_3', name: 'Noah', avatar_id: 'dog' }
  ];
  res.json(kids);
};

const getKid = (req, res) => {
  const { id } = req.params;
  // Get specific kid from database
  // (In a real implementation, this would query the database)
  const kid = { id, name: 'Emma', avatar_id: 'bear' };
  res.json(kid);
};

const updateKid = (req, res) => {
  const { id } = req.params;
  const { name, avatar_id } = req.body;
  
  // Update kid in database
  // (In a real implementation, this would update the database)
  res.json({ message: 'Kid updated successfully', id, name, avatar_id });
};

const updateAvatar = (req, res) => {
  const { id } = req.params;
  const { avatar_id } = req.body;
  
  // Update avatar in database
  // (In a real implementation, this would update the database)
  res.json({ message: 'Avatar updated successfully', id, avatar_id });
};

module.exports = { getAllKids, getKid, updateKid, updateAvatar };
