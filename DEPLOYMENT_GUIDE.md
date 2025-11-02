# 🚀 TrafficBot Pro - Deployment Guide

Complete step-by-step guide to launch your app on the Whop marketplace.

---

## 📋 Prerequisites Checklist

Before you start, make sure you have:
- [ ] A Whop account
- [ ] A Vercel account (free tier works)
- [ ] Your app code ready (this repository)
- [ ] Basic knowledge of using terminal/command line

---

## 🏗️ Part 1: Set Up Your Whop App

### Step 1: Create Your App on Whop

1. Go to [Whop Developer Portal](https://whop.com/apps)
2. Click **"Create App"** or **"New App"**
3. Fill out the app details:
   - **App Name**: TrafficBot Pro (or your preferred name)
   - **Description**: AI-powered social media automation that drives thousands of views daily
   - **Category**: Marketing / Social Media
   - **Icon**: Upload a logo (512x512px recommended)
4. Click **"Create"**

### Step 2: Get Your Whop API Credentials

After creating your app, you'll see your credentials:

```
NEXT_PUBLIC_WHOP_APP_ID=app_xxxxxxxxxxxxx
WHOP_API_KEY=whop_xxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_WHOP_COMPANY_ID=biz_xxxxxxxxxxxxx
```

**⚠️ IMPORTANT**: Copy these and save them somewhere safe. You'll need them in the next steps.

### Step 3: Configure App Settings in Whop Dashboard

In your Whop app settings, configure:

1. **App URL** (we'll add this after deploying to Vercel - come back to this)
2. **Webhook URL**: `https://your-app-url.vercel.app/api/webhooks` (add after deployment)
3. **Scopes/Permissions**: Enable these:
   - Read user profile
   - Read memberships
   - (Add others as needed)

---

## 🌐 Part 2: Deploy to Vercel

### Step 1: Install Vercel CLI (if not already installed)

```bash
npm install -g vercel
```

Or using bun:
```bash
bun add -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

Follow the prompts to authenticate.

### Step 3: Deploy Your App

From your project directory:

```bash
# First deployment
vercel

# Follow the prompts:
# - Set up and deploy? → Yes
# - Which scope? → Select your account
# - Link to existing project? → No
# - What's your project's name? → trafficbot-pro (or your choice)
# - In which directory is your code located? → ./ (press Enter)
# - Want to override settings? → No
```

**Wait for deployment to complete...**

You'll get a URL like: `https://trafficbot-pro-xxxxx.vercel.app`

### Step 4: Set Environment Variables in Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your project (trafficbot-pro)
3. Go to **Settings** → **Environment Variables**
4. Add these variables (use the values from Whop Step 2):

```bash
# Required Whop Variables
NEXT_PUBLIC_WHOP_APP_ID=app_xxxxxxxxxxxxx
WHOP_API_KEY=whop_xxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_WHOP_COMPANY_ID=biz_xxxxxxxxxxxxx

# Optional - for automation security
AUTOMATION_SECRET=your-random-secret-key-here

# Database (automatically works with SQLite)
# No additional database config needed!
```

**To generate AUTOMATION_SECRET**, run in terminal:
```bash
openssl rand -base64 32
```

5. Click **"Save"** for each variable
6. After adding all variables, **redeploy**:

```bash
vercel --prod
```

### Step 5: Set Up Database

Your app uses SQLite which runs automatically. After deployment, initialize it:

```bash
# Run migrations (this sets up your database)
vercel env pull .env.local
bun prisma generate
bun prisma migrate deploy
```

Or if you prefer to do it via Vercel:
1. Go to Vercel Dashboard → Your Project → Settings → Functions
2. The database will auto-initialize on first user access

---

## 🔗 Part 3: Connect Vercel to Whop

### Step 1: Update Whop App Settings

Go back to your Whop app settings and add:

1. **App URL**: `https://your-app-name.vercel.app`
2. **Webhook URL**: `https://your-app-name.vercel.app/api/webhooks`
3. **Redirect URLs** (if using OAuth):
   - `https://your-app-name.vercel.app/api/auth/callback`

### Step 2: Enable Webhooks

In Whop app settings, enable these webhook events:
- `membership.created`
- `membership.cancelled`
- `membership.expired`
- `payment.succeeded`
- `payment.failed`

### Step 3: Test Your Integration

1. Go to your Whop app dashboard
2. Click **"Preview"** or **"Test App"**
3. Your app should load in an iframe
4. Try creating a campaign to test functionality

---

## 🎨 Part 4: Configure Your Marketplace Listing

### Step 1: App Store Information

In Whop Developer Portal, fill out:

1. **App Name**: TrafficBot Pro
2. **Tagline**: "Drive Thousands of Views Daily with AI-Powered Automation"
3. **Description**:
   ```
   🚀 TrafficBot Pro - Explosive Social Media Traffic Engine

   Automate your entire social media presence and drive massive traffic to your landing pages.

   ✨ FEATURES:
   • Auto-post to TikTok, Instagram, Twitter multiple times daily
   • AI-powered viral content generation with 6 hook types
   • Auto-DM influencers (2+ per day per platform)
   • Smart scheduling based on peak engagement times
   • Viral potential prediction (90%+ accuracy)
   • Real-time analytics & traffic tracking
   • Multi-income stream management

   💎 PRICING:
   • 7-Day FREE Trial (no credit card required)
   • Starter: $29/mo - 1 campaign, 6 posts/day
   • Pro: $67/mo - 3 campaigns, 15 posts/day
   • Agency: $147/mo - Unlimited everything

   🔥 Join 1000+ marketers driving massive traffic on autopilot!
   ```

4. **Screenshots**: Add 3-5 screenshots showing:
   - Dashboard overview
   - Viral content generator
   - Analytics/stats
   - Campaign setup
   - Pricing page

5. **Demo Video** (optional but recommended):
   - 30-60 second walkthrough
   - Show key features
   - Upload to YouTube/Vimeo and link

### Step 2: Pricing Configuration

Set up your pricing tiers in Whop:

1. **Free Trial Plan**:
   - Price: $0
   - Duration: 7 days
   - Converts to: Starter plan

2. **Starter Plan**:
   - Price: $29/month
   - Features listed

3. **Pro Plan**:
   - Price: $67/month
   - Features listed

4. **Agency Plan**:
   - Price: $147/month
   - Features listed

### Step 3: Support & Documentation

1. **Support Email**: your-support@email.com
2. **Documentation URL**: Link to your docs (or use MARKETPLACE.md)
3. **Discord/Community**: (optional) Your community link

---

## ✅ Part 5: Final Checks & Launch

### Pre-Launch Checklist

- [ ] App loads correctly in Whop iframe
- [ ] Authentication works (users can sign in with Whop)
- [ ] Database is working (campaigns can be created)
- [ ] All API routes are responding
- [ ] Pricing tiers are correctly configured
- [ ] Webhook endpoint is receiving events
- [ ] Test the 7-day trial flow
- [ ] Analytics are tracking properly
- [ ] Error handling works (try breaking things!)

### Testing Checklist

1. **Create a Test Campaign**:
   - [ ] Form submits successfully
   - [ ] Data saves to database
   - [ ] Shows in dashboard

2. **Test Viral Content Generator**:
   - [ ] Generates content
   - [ ] Shows viral score
   - [ ] Can use content for posts

3. **Test Post Scheduling**:
   - [ ] Can schedule a post
   - [ ] Post appears in posts list
   - [ ] Scheduled time is correct

4. **Test Influencer Management**:
   - [ ] Can add influencer
   - [ ] Shows in influencer list
   - [ ] Score calculation works

5. **Test Subscription Flow**:
   - [ ] Trial signup works
   - [ ] Trial countdown shows
   - [ ] Upgrade options appear
   - [ ] Usage limits enforced

### Launch Steps

1. **Set App to Public** in Whop Dashboard:
   - Go to your app settings
   - Change status from "Draft" to "Public"
   - Submit for review (if required)

2. **Announce Your Launch**:
   - Share on social media
   - Post in Whop community
   - Email your audience
   - Create launch content

3. **Monitor First Users**:
   - Watch error logs in Vercel
   - Check database for new signups
   - Respond to support requests quickly
   - Gather feedback

---

## 🔧 Part 6: Automation Setup (Cron Jobs)

Your app includes automation for posting and DMs. Set this up:

### Option 1: Vercel Cron (Recommended)

The `vercel.json` file is already configured:

```json
{
  "crons": [
    {
      "path": "/api/automation/run",
      "schedule": "*/15 * * * *"
    }
  ]
}
```

This runs every 15 minutes automatically on Vercel Pro plan.

**⚠️ Note**: Vercel Cron requires a **Pro plan** ($20/month)

### Option 2: External Cron Service (Free Alternative)

Use a free service like [cron-job.org](https://cron-job.org):

1. Sign up for free account
2. Create a new cron job:
   - URL: `https://your-app.vercel.app/api/automation/run`
   - Method: POST
   - Headers: `Authorization: Bearer YOUR_AUTOMATION_SECRET`
   - Schedule: Every 15 minutes

---

## 📊 Part 7: Monitoring & Maintenance

### Monitor Your App

1. **Vercel Dashboard**:
   - Check deployment logs
   - Monitor function usage
   - Watch for errors

2. **Whop Analytics**:
   - Track user signups
   - Monitor subscription conversions
   - Watch usage patterns

3. **Database Monitoring**:
   ```bash
   # View database via Prisma Studio
   bun prisma studio
   ```

### Common Issues & Solutions

**Issue**: App not loading in Whop iframe
- **Solution**: Check CORS settings and iframe security headers

**Issue**: Authentication errors
- **Solution**: Verify WHOP_API_KEY and APP_ID are correct

**Issue**: Database not working
- **Solution**: Run `bun prisma migrate deploy` again

**Issue**: Automation not running
- **Solution**: Check Vercel Cron or external cron service setup

---

## 🎯 Part 8: Growth & Optimization

### Week 1-2: Initial Launch
- [ ] Monitor for bugs and fix immediately
- [ ] Gather user feedback
- [ ] Adjust pricing if needed
- [ ] Create support documentation

### Month 1: Optimize
- [ ] Add requested features
- [ ] Improve onboarding flow
- [ ] Create tutorial videos
- [ ] Build email sequences

### Month 2+: Scale
- [ ] Add more integrations (more platforms)
- [ ] Create affiliate program
- [ ] Build community (Discord)
- [ ] Launch marketing campaigns

---

## 🆘 Support & Resources

### Useful Links
- **Whop Docs**: https://dev.whop.com
- **Vercel Docs**: https://vercel.com/docs
- **Prisma Docs**: https://www.prisma.io/docs
- **Next.js Docs**: https://nextjs.org/docs

### Getting Help
- **Whop Discord**: https://discord.gg/whop
- **Whop Support**: support@whop.com
- **Vercel Support**: vercel.com/support

---

## 🎉 You're Ready to Launch!

Follow these steps in order, and you'll have your app live on the Whop marketplace.

**Pro Tips**:
1. Test everything twice before launch
2. Have a support system ready (email, Discord, etc.)
3. Monitor closely in the first 48 hours
4. Iterate based on user feedback
5. Market your app consistently

**Good luck with your launch! 🚀**

---

## 📝 Quick Reference Commands

```bash
# Deploy to Vercel
vercel --prod

# Update environment variables
vercel env pull .env.local

# Run database migrations
bun prisma migrate deploy

# View database
bun prisma studio

# Check logs
vercel logs

# Build locally to test
bun run build
```
