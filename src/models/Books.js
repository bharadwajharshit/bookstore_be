
export default (sequelize, DataTypes) => {
    const BookSchema = sequelize.define(
        'BookSchema',
        {
            book_name: {
                type: DataTypes.STRING(45),
            },
            book_subtitle : {
                type: DataTypes.STRING(255),
                defaultValue : null
            },
            book_writer_name: {
                type: DataTypes.STRING(45),
            },
            book_edition: {
                type: DataTypes.STRING(255),
            },
            book_img: {
                type: DataTypes.STRING(255),
            },
            price: {
                type: DataTypes.DOUBLE(),
            },
            ratting: {
                type: DataTypes.ENUM('1', '2', '3', '4', '5'),
                defaultValue: null
            },
            description: {
                type: DataTypes.STRING(255),
            },
            status: {
                type: DataTypes.ENUM('Active', 'Inactive'),
                defaultValue: 'Active',
            }
        },
        {
            underscored: true,
            timestamps: true,
            tableName: 'books'
        },

    );


    return BookSchema;
};
