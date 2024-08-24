
export default (sequelize, DataTypes) => {
  const User = sequelize.define(
    'User',
    {
      username: {
        type: DataTypes.STRING(100),
      },
      email: {
        type: DataTypes.STRING(100),
      },
      password: {
        type: DataTypes.STRING(255),
      },
      first_name: {
        type: DataTypes.STRING(200),
        defaultValue: null
      },
      last_name: {
        type: DataTypes.STRING(200),
        defaultValue: null
      }

    },
    {
      underscored: true,
      timestamps: true,
      tableName: "users"
    },

  );

  return User;
};
