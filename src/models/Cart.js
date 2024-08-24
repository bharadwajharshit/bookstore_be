
export default (sequelize, DataTypes) => {
    const CartSchema = sequelize.define(
        'CartSchema',
        {
            user_id: {
                type: DataTypes.INTEGER()
            },
            book_id: {
                type: DataTypes.INTEGER(),
            },
            quantity: {
                type: DataTypes.INTEGER(),
                defaultValue : 1,
            },
            status: {
                type: DataTypes.ENUM('Pending', 'Complete'),
                defaultValue: 'Pending',
            }
        },
        {
            underscored: true,
            timestamps: true,
            tableName: 'cart'
        },

    );

    CartSchema.associate = (models) => {
        CartSchema.belongsTo(models.BookSchema, { foreignKey: 'book_id', onDelete: 'cascade', as: "books" });
    };

    return CartSchema;
};
