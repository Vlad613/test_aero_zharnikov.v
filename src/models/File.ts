import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface FileAttributes {
  id: number;
  user_id: number;
  original_name: string;
  extension: string;
  mime_type: string;
  size: number;
  storage_name: string;
  upload_date: Date;
}

interface FileCreationAttributes extends Optional<FileAttributes, 'id' | 'upload_date'> {}

class File extends Model<FileAttributes, FileCreationAttributes> implements FileAttributes {
  public id!: number;
  public user_id!: number;
  public original_name!: string;
  public extension!: string;
  public mime_type!: string;
  public size!: number;
  public storage_name!: string;
  public upload_date!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

File.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    original_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    extension: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    mime_type: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    size: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    storage_name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    upload_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: 'files',
    underscored: true,
  }
);

export default File;
