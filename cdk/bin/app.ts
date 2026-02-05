#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { WafAlbStack } from '../lib/waf-alb-stack';

const app = new cdk.App();
new WafAlbStack(app, 'WafAlbStack');
