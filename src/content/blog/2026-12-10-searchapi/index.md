---
title: "Building an AI Product Discovery Engine with SearchApi MCP"
description: "This tutorial helps you build an AI product discovery engine with SearchApi MCP using Reddit as a practical example to understand problems worth solving."
slug: "building-ai-product-discovery-engine-searchapi-mcp"
tags: ["AI agents", "SearchApi", "MCP", "Developer Tools", "JavaScript"]
pubDate: 2026-12-10
coverImage: ./ProductDiscoveryEngine.png
tldr: Build a product discovery engine powered by AI using Reddit as a practical example where users are not only guessing on what to build but providing talking points in understanding problems to solve through its community.
faq: 
    - question: "What is SearchApi MCP, and how does it help AI agents access real-time search data?"
      answer: "SearchApi MCP is a hosted service made available to agents to access real-time data sources from SearchApi tools. Accessing real-time search data is made possible because of the connectors in the AI agent when SearchApi MCP is added."
    - question: "What do I need to set up SearchApi MCP with Claude Desktop?"
      answer: "The required set up is to have the Claude Desktop downloaded, create an account on [searchapi.io](https://www.searchapi.io/?utm_source=dev&utm_medium=ambassador&utm_campaign=iamteri.tech), and follow the instructions on the [MCP docs](https://www.searchapi.io/integrations/mcp) page to add a custom connector in Claude Desktop."
    - question: "How do I connect SearchApi MCP to Claude Desktop using a custom connector?"
      answer: "Go to the settings page of your client, Claude Desktop and find Plugins to add a custom connector which is a URL from the SearchApi MCP docs."
---

Developer tool platforms like [SearchApi](https://www.searchapi.io/?utm_source=dev&utm_medium=ambassador&utm_campaign=iamteri.tech) allow developers to perform real-time search engine results page (SERP) scraping through its API. Web scraping has seen tremendous development and doesn’t require you doing manual data collection. Now, it is faster and more intuitive to extract web information using AI and the SearchApi Model Context Protocol [(MCP)](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro).

This tutorial will help you understand how to build a product discovery engine powered by AI using Reddit as a practical example where users are not only guessing on what to build but providing talking points in understanding problems to solve through its community. 

Using Claude Desktop and your [searchapi.io](https://www.searchapi.io/?utm_source=dev&utm_medium=ambassador&utm_campaign=iamteri.tech) account is necessary to complete this tutorial with the help of natural language (prompts) in an efficient way to build something that provides value not only for developers but indie hackers, founders, and others will find this useful.

As part of SearchApi developer ambassador program, I will be educating you on the use of its APIs which has roughly over 100 engines whilst shipping real products.

<img class="dark:hidden" src="https://res.cloudinary.com/terieyenike/image/upload/v1796834433/SearchApi/searchapi_logo_black_h.png" alt="SearchApi logo" loading="lazy">
<img class="hidden dark:block" src="https://res.cloudinary.com/terieyenike/image/upload/v1796895232/SearchApi/searchapi_logo_white_h.png" alt="SearchApi logo" loading="lazy">

Let's get started!

## Prerequisites

For this project, you’ll need the following:
- Claude desktop
- SearchApi API key
- OpenRouter API key

Download the [Claude Desktop](https://claude.com/download) for your operating system so you can add a custom connector.

## What Is SearchApi MCP?

SearchApi MCP is a hosted service that gives AI agents access to real-time data with permission via OAuth. OAuth is the recommended authentication method when connecting your client (Claude) to the MCP server.

With the SearchApi MCP server, you get the search engines needed to search the web and provide relevant information for discovering ideas in online communities and presenting them in a useful way.

![How Claude gets live data through the SearchApi MCP](https://res.cloudinary.com/terieyenike/image/upload/v1796834541/SearchApi/threadminer_proj/claude_searchapi_mcp_amazon_reddit_youtube.png)

Scraping at scale can be a major problem, which is why a service like SearchApi MCP helps you avoid the following:

* **Bot detection**: Checks for automated software or scripts. 
* **Captcha**: Tests that make you prove you are human to stop automated access.
* **Rate limits**: A limit on how many requests you can make in a short time.
* **Login**: Most website data or sessions can only be accessed after logging in.   
* **Geo blocks**: Access restricted to certain locations only.

## What Are the Benefits of Using SearchApi MCP Instead of Manually Searching Reddit for Product Ideas?

SearchApi does the scraping on your behalf without you lifting a finger. Therefore, you get access to authentic data sources that are structured and secure. 

What will take you days manually, can be done in seconds with SearchApi using Reddit search as a tool.

* **Fast search**: With the volume of content in Reddit, it is practically impossible to manually crawl through all the pages to get the information you need.   
* **AI-assisted product research**: The primary purpose of AI in product research is to take your community discussions and produce relevant web page sources useful for ideation and problem discovery worth solving.   
* **Direct access to original discussions**: Retrieve only links from the data source (Reddit posts) you want.

## Creating a New MCP Integration 

This integration process is crucial for the client, Claude as it will embed the SearchApi tools it can call. 

Now, let’s configure a new MCP integration. In your [searchapi.io](https://www.searchapi.io/?utm_source=dev&utm_medium=ambassador&utm_campaign=iamteri.tech) dashboard, go to the MCP section in the sidebar and do the following:

1. Click the New Integration button.

![New MCP integration button](https://res.cloudinary.com/terieyenike/image/upload/v1796834182/SearchApi/threadminer_proj/2.png)

2. Give the MCP integration a name.

![MCP integration name](https://res.cloudinary.com/terieyenike/image/upload/v1796834182/SearchApi/threadminer_proj/3.png)

3. Next, select the Reddit tool from the list of recommended bundles.

![Reddit tool](https://res.cloudinary.com/terieyenike/image/upload/v1796834182/SearchApi/threadminer_proj/4.png)

With the Reddit selected, scroll down and you notice all the highlighted tools from the above bundle.  

![Highlighted tools](https://res.cloudinary.com/terieyenike/image/upload/v1796834182/SearchApi/threadminer_proj/5.png)

4. Now, scroll down and create your new integration.

![Create new integration](https://res.cloudinary.com/terieyenike/image/upload/v1796834182/SearchApi/threadminer_proj/6.png)

5. Copy your MCP URL. You’ll need it in the client interface during setup.  

![MCP URL](https://res.cloudinary.com/terieyenike/image/upload/v1796834182/SearchApi/threadminer_proj/7.png)

**NB**: SearchApi provides you with 100 free requests for experimenting.

## Setting Up Your Client

The client here is the Claude Desktop and the setup is to create a custom connector within the client by following these steps:

1. Open the settings and locate Plugins.  
2. Click Add and the select Add custom connector from the dropdown  

![Add custom connector](https://res.cloudinary.com/terieyenike/image/upload/v1796834180/SearchApi/threadminer_proj/1.png)

### Connecting SearchApi MCP in Claude Desktop

3. In the provided input, paste in your remote MCP server URL.  

![Paste MCP URL](https://res.cloudinary.com/terieyenike/image/upload/v1796834180/SearchApi/threadminer_proj/8.png)

And add the custom connector.  

![Add custom connector](https://res.cloudinary.com/terieyenike/image/upload/v1796834180/SearchApi/threadminer_proj/9.png)

4. Authorize access: Click Authorize to continue and gain access to your SearchApi account in a new browser tab.  

![Authorize access](https://res.cloudinary.com/terieyenike/image/upload/v1796834180/SearchApi/threadminer_proj/10.png)

5. After this, click the Open desktop app button to complete the setup.

![Open desktop app](https://res.cloudinary.com/terieyenike/image/upload/v1796834180/SearchApi/threadminer_proj/11.png)

Here are the plugins with the read-only Reddit tools in Claude.

![Reddit tools in Claude](https://res.cloudinary.com/terieyenike/image/upload/v1796834178/SearchApi/threadminer_proj/12.png)

## Exploring Reddit Search With the Agent

Before building the discussion discovery engine, go to your SearchApi MCP dashboard and copy the prompt in the Reddit Search API to verify the authenticity of the result from the API. 

![Reddit search API prompt](https://res.cloudinary.com/terieyenike/image/upload/v1796834178/SearchApi/threadminer_proj/13.png)

Here is a video showing the result of the sample Reddit Search with all the list links of mechanical keyboards and from the link leads to the actual post. 

<video controls muted playsinline preload="metadata" aria-label="SearchApi product discovery engine demo" style="display: block; width: 100%; height: auto; border-radius: 10px;">
  <source src="https://res.cloudinary.com/terieyenike/video/upload/v1796834192/SearchApi/video/Screen_Recording_2026-12-02_at_11.19.48_AM.mov" type="video/mp4">
  Your browser does not support embedded video. <a href="https://res.cloudinary.com/terieyenike/video/upload/v1796834192/SearchApi/video/Screen_Recording_2026-12-02_at_11.19.48_AM.mov">Watch the demo directly</a>.
</video>

For every request made in Claude Desktop, your account uses its credit. 

## Building the Discussion Discovery Engine

In this section, AI will be our lifewire to conceptualize the build and make it a reality. For now, let's experiment with an actual prompt for problems people keep complaining about.

Copy and paste this prompt into your agent:

```md
I want to know what people keep complaining about in remote work tools communities. So, can we use SearchApi to search Reddit and pull out the recurring complaints, ranked by how often they come up?
```

![Remote work tools complaints spreadsheet](https://res.cloudinary.com/terieyenike/image/upload/v1796834175/SearchApi/threadminer_proj/14.png)

![Remote work tools complaints bar chart](https://res.cloudinary.com/terieyenike/image/upload/v1796834175/SearchApi/threadminer_proj/15.png)

Now the most interesting part of this project is to build a comprehensive user interface that lets the audience understand and uncover the recurring complaints and present them in a useful manner.

Go back to Claude Desktop and paste these elaborate prompt below to build the UI. 

<script src="https://gist.github.com/Terieyenike/578671ac89a727cc009e429f6255c85f.js"></script>

If you do not want to run the prompt, here is the [GitHub repository](https://github.com/Terieyenike/searchapi_reddit_miner) with the code. Clone it and follow the instructions on installation. 

Here is how the UI looks as when you search for any topic of your choice, the tool gives valuable insights into threads, reading comments, and complaints as shown:

<video controls muted playsinline preload="metadata" aria-label="SearchApi product discovery engine demo" style="display: block; width: 100%; height: auto; border-radius: 10px;">
  <source src="https://res.cloudinary.com/terieyenike/video/upload/f_mp4/v1796834342/SearchApi/video/Screen_Recording_2026-12-03_at_12.02.39_PM.mov" type="video/mp4">
  Your browser does not support embedded video. <a href="https://res.cloudinary.com/terieyenike/video/upload/f_mp4/v1796834342/SearchApi/video/Screen_Recording_2026-12-03_at_12.02.39_PM.mov">Watch the demo directly</a>.
</video>

Just to be sure we got actual results from the Reddit tool in SearchApi, go to your dashboard “Search History” as this gives the same results in the UI in HTML and JSON formats.

![Search history](https://res.cloudinary.com/terieyenike/image/upload/v1796834177/SearchApi/threadminer_proj/search_history.png)

## Way Forward

With 100+ APIs available, connect only the relevant tools needed for your tasks such as we did with integrating SearchApi MCP to Claude Desktop and making it work in a web app.

SearchApi has the ability to link to any AI agent like Grok, Hermes, Claude, ChatGPT, and so on. 

Check out the [docs](https://www.searchapi.io/?utm_source=dev&utm_medium=ambassador&utm_campaign=iamteri.tech) for further integrations you may likely want to try.


## Related tutorial

For another practical MCP workflow, see [how to scrape websites using Bright Data MCP and AI agents](/bright-data-mcp/), a walkthrough using LangChain, Claude, FastAPI, and Next.js.
