using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SmartDevCo.SchoolSales.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddPresentationBrandLogo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "BrandLogoUrl",
                table: "presentations",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "BrandLogoUrl",
                table: "presentations");
        }
    }
}
