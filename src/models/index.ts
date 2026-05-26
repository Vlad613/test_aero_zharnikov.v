import sequelize from '../config/database';
import User from './User';
import Session from './Session';
import File from './File';

User.hasMany(Session, { foreignKey: 'user_id' });
Session.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(File, { foreignKey: 'user_id' });
File.belongsTo(User, { foreignKey: 'user_id' });

export { sequelize, User, Session, File };
