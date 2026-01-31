const moment = require('moment');

const getAllChores = (req, res) => {
  // Get all chores from database
  // (In a real implementation, this would query the database)
  const chores = [
    { id: 'chore_1', child_name: 'Emma', description: 'Make bed', category: 'morning', points: 5, completed: false },
    { id: 'chore_2', child_name: 'Emma', description: 'Brush teeth', category: 'morning', points: 3, completed: false },
    { id: 'chore_3', child_name: 'Liam', description: 'Feed pets', category: 'morning', points: 4, completed: false },
    { id: 'chore_4', child_name: 'Noah', description: 'Clean room', category: 'afternoon', points: 6, completed: false }
  ];
  res.json(chores);
};

const getChore = (req, res) => {
  const { id } = req.params;
  // Get specific chore from database
  // (In a real implementation, this would query the database)
  const chore = { id, child_name: 'Emma', description: 'Make bed', category: 'morning', points: 5, completed: false };
  res.json(chore);
};

const markComplete = (req, res) => {
  const { id } = req.params;
  const { completed_by } = req.body;
  
  // Mark chore complete in database
  // (In a real implementation, this would update the database)
  const completionTime = new Date().toISOString();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  
  res.json({
    message: 'Chore marked complete',
    id,
    completed_at: completionTime,
    completed_by,
    timezone
  });
};

const updateChore = (req, res) => {
  const { id } = req.params;
  const { description, category, points } = req.body;
  
  // Update chore in database
  // (In a real implementation, this would update the database)
  res.json({ message: 'Chore updated successfully', id, description, category, points });
};

const getAllCompletions = (req, res) => {
  // Get all completion records
  // (In a real implementation, this would query the database)
  const completions = [
    { id: 1, kid_id: 'kid_1', chore_id: 'chore_1', completed_at: '2026-01-31T07:15:23.456Z', completed_by: 'iPad', timezone: 'America/Chicago' },
    { id: 2, kid_id: 'kid_2', chore_id: 'chore_3', completed_at: '2026-01-31T07:45:12.345Z', completed_by: 'iPad', timezone: 'America/Chicago' }
  ];
  res.json(completions);
};

const getWeekCompletions = (req, res) => {
  // Get this week's completion records
  const weekStart = moment().startOf('week').format('YYYY-MM-DD');
  const weekEnd = moment().endOf('week').format('YYYY-MM-DD');
  
  // (In a real implementation, this would query the database with date filters)
  const weekCompletions = [
    { id: 1, kid_id: 'kid_1', chore_id: 'chore_1', completed_at: '2026-01-31T07:15:23.456Z', completed_by: 'iPad', timezone: 'America/Chicago' }
  ];
  res.json({ week_start: weekStart, week_end: weekEnd, completions: weekCompletions });
};

const getArchiveCompletions = (req, res) => {
  // Get all previous completion records
  // (In a real implementation, this would query the database)
  const archiveCompletions = [
    { id: 1, kid_id: 'kid_1', chore_id: 'chore_1', completed_at: '2026-01-31T07:15:23.456Z', completed_by: 'iPad', timezone: 'America/Chicago' }
  ];
  res.json(archiveCompletions);
};

module.exports = { 
  getAllChores, 
  getChore, 
  markComplete, 
  updateChore,
  getAllCompletions,
  getWeekCompletions,
  getArchiveCompletions 
};
