export default (sequelize, DataTypes) => {
  const UserDevice = sequelize.define(
    'UserDevice',
    {
      user_id: {
        type: DataTypes.INTEGER(),
      },
      id_token: {
        type: DataTypes.TEXT()
      }
    },
    {
      underscored: true,
      tableName: "user_devices"
    }
  );

  UserDevice.associate = (models) => {
    UserDevice.belongsTo(models.User, { foreignKey: 'user_id', as: "users" });
  };

  return UserDevice;
};
