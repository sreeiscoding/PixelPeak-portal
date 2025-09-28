# Deployment Instructions

## Environment Variables

Before deploying, ensure the following environment variables are set:

- `JWT_SECRET`: Secret key for JWT token signing
- `MONGO_URI`: MongoDB connection string
- `CLOUDINARY_CLOUD_NAME`: Cloudinary cloud name
- `CLOUDINARY_API_KEY`: Cloudinary API key
- `CLOUDINARY_API_SECRET`: Cloudinary API secret
- `TWITTER_BEARER_TOKEN`: Twitter API bearer token (optional)
- `REDDIT_CLIENT_ID`: Reddit API client ID (optional)
- `REDDIT_CLIENT_SECRET`: Reddit API client secret (optional)
- `REDDIT_USERNAME`: Reddit username (optional)
- `REDDIT_PASSWORD`: Reddit password (optional)

## Local Development

1. Run `start.bat` to install dependencies, start server, build client, and run preview.

## Docker Deployment

1. Build and run with Docker Compose:
   ```
   docker-compose up --build
   ```

## Heroku Deployment

1. Install Heroku CLI and login:
   ```
   heroku login
   ```

2. Create a new Heroku app:
   ```
   heroku create your-app-name
   ```

3. Set environment variables:
   ```
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set MONGO_URI=your_mongo_uri
   # Set other variables as needed
   ```

4. Deploy:
   ```
   git push heroku main
   ```

5. For MongoDB, use MongoDB Atlas or Heroku add-on.

## AWS Deployment

### Using Elastic Beanstalk

1. Install AWS CLI and EB CLI.

2. Initialize EB:
   ```
   eb init
   ```

3. Create environment:
   ```
   eb create production
   ```

4. Set environment variables in AWS console or using EB CLI.

5. Deploy:
   ```
   eb deploy
   ```

### Using ECS

1. Build Docker image:
   ```
   docker build -t pixelpeak-portal .
   ```

2. Push to ECR.

3. Create ECS cluster, task definition, and service.

4. Use docker-compose.yml as reference for services.

## Notes

- Social media integrations (Twitter, Reddit) are optional and will be skipped if credentials are not provided.
- File uploads require Cloudinary configuration.
- Ensure MongoDB is accessible from the deployment environment.
