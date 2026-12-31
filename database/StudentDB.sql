/*
    StudentDB - database setup for the StudentCrud project.
    Run in SSMS or sqlcmd. Safe to re-run: creates only what is missing.
    Schema matches the EF Core model (Student.api/Model/Student.cs,
    [Table("StudentMaster")]).
*/

IF DB_ID(N'StudentDB') IS NULL
BEGIN
    CREATE DATABASE [StudentDB];
END
GO

USE [StudentDB];
GO

IF OBJECT_ID(N'dbo.StudentMaster', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[StudentMaster]
    (
        [studentid] INT IDENTITY(1000,1) NOT NULL,
        [studName]  NVARCHAR(MAX) NOT NULL,
        [mobileNo]  NVARCHAR(MAX) NOT NULL,
        [email]     NVARCHAR(MAX) NOT NULL,
        [city]      NVARCHAR(MAX) NULL,
        [state]     NVARCHAR(MAX) NULL,
        CONSTRAINT [PK_StudentMaster] PRIMARY KEY CLUSTERED ([studentid] ASC)
    );
END
GO

-- Sample data (fake demo rows; inserted only when the table is empty)
IF NOT EXISTS (SELECT 1 FROM [dbo].[StudentMaster])
BEGIN
    INSERT INTO [dbo].[StudentMaster] ([studName], [mobileNo], [email], [city], [state])
    VALUES
        (N'Demo Student One',   N'01000000001', N'demo.one@example.com',   N'Dhaka',      N'Dhaka'),
        (N'Demo Student Two',   N'01000000002', N'demo.two@example.com',   N'Chattogram', N'Chattogram'),
        (N'Demo Student Three', N'01000000003', N'demo.three@example.com', N'Khulna',     N'Khulna');
END
GO

SELECT [studentid], [studName], [mobileNo], [email], [city], [state]
FROM [dbo].[StudentMaster]
ORDER BY [studentid];
GO
