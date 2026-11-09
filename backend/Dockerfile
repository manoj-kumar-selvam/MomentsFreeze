# Multi-stage build for ASP.NET Core .NET 10 Web API
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

# Copy project file and restore dependencies
COPY MomentsFreeze.Api/MomentsFreeze.Api.csproj MomentsFreeze.Api/
RUN dotnet restore MomentsFreeze.Api/MomentsFreeze.Api.csproj

# Copy all source files and publish release build
COPY MomentsFreeze.Api/ MomentsFreeze.Api/
WORKDIR /src/MomentsFreeze.Api
RUN dotnet publish MomentsFreeze.Api.csproj -c Release -o /app/publish

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .

EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080

ENTRYPOINT ["dotnet", "MomentsFreeze.Api.dll"]
