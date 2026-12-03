import type { Card } from '../../../core/types'

export const weakSoaC03CardIdsToReplace = new Set<string>([
  'soa-monitoring-003',
  'soa-monitoring-m9-005',
  'soa-monitoring-m9-006',
  'soa-monitoring-m9-009',
  'soa-monitoring-m9-012',
  'soa-monitoring-m15-020',
  'soa-reliability-005',
  'soa-reliability-007',
  'soa-reliability-m7-002',
  'soa-reliability-m7-003',
  'soa-reliability-m7-006',
  'soa-reliability-m8-003',
  'soa-reliability-m8-005',
  'soa-reliability-m8-007',
  'soa-reliability-m13-003',
  'soa-reliability-m13-008',
  'soa-automation-003',
  'soa-automation-007',
  'soa-security-002',
  'soa-security-003',
])

export const amazonPriorityCards: Card[] = [
  {
    id: 'soa-priority-amz-001',
    domain: 'security-compliance',
    task: '4.2',
    tags: ['soa-c03', 'amazon-direct', 'route53', 'ses', 'spf'],
    question:
      'A company hosts the domain example.com in Amazon Route 53 and sends email by using Amazon SES. Some recipient servers reject the email messages. Which Route 53 configuration will resolve the delivery issue?',
    options: [
      'Add a TXT record with "v=spf1 include:amazonses.com -all"',
      'Add an alias (A) record that points to Amazon SES service IP addresses',
      'Enable DNSSEC for the domain',
      'Add a mail exchange (MX) record that points to Amazon SES service IP addresses',
    ],
    correctAnswers: [0],
    explanation:
      'An SPF TXT record authorizes SES senders for the domain and helps recipient mail servers validate the sender.',
  },
  {
    id: 'soa-priority-amz-002',
    domain: 'monitoring-remediation',
    task: '1.3',
    tags: ['soa-c03', 'amazon-direct', 'cloudwatch', 'eventbridge', 'automation'],
    question:
      'A company uses AWS Systems Manager Automation to remediate EC2 findings and wants to run a custom runbook whenever one specific CloudWatch alarm is invoked. Which solution meets this requirement with the least operational overhead?',
    options: [
      'Create an Amazon EventBridge rule that matches the alarm state change event pattern for the alarm and invoke the runbook as a target',
      'Configure the CloudWatch alarm to publish to an SNS topic and create an Automation subscription to the topic',
      'Create an AWS Lambda function that is invoked by alarm state changes and have Lambda invoke the runbook',
      'Create a custom AWS Config rule that emits a compliance change when the alarm changes state and use remediation',
    ],
    correctAnswers: [0],
    explanation:
      'EventBridge can match CloudWatch alarm state-change events and directly invoke Automation runbooks without custom code.',
  },
  {
    id: 'soa-priority-amz-003',
    domain: 'reliability-continuity',
    task: '2.3',
    tags: ['soa-c03', 'amazon-direct', 'alb', 'nlb', 'health-checks'],
    question:
      'An application is load balanced across multiple Availability Zones with a web tier and an API tier. The web tier serves HTTP requests. The API tier handles millions of requests. Which health-check solution meets the requirements?',
    options: [
      'Configure ALB health checks for the web tier using HTTP path /index.html and status codes 200-399, and configure NLB health checks for the API tier using TCP on port 8080',
      'Configure NLB health checks for both tiers, using HTTP path /index.html on port 8080 for web and TCP on port 8080 for API',
      'Configure ALB health checks for the web tier using TCP on port 80, and configure NLB health checks for the API tier using HTTP path /api/health and status codes 200-399',
      'Configure ALB health checks for both tiers and use TCP checks for web on port 80 and API on port 8080',
    ],
    correctAnswers: [0],
    explanation:
      'ALB is appropriate for HTTP path-based checks in the web tier, and NLB TCP health checks are appropriate for very high-throughput API traffic.',
  },
  {
    id: 'soa-priority-amz-004',
    domain: 'security-compliance',
    task: '4.2',
    tags: ['soa-c03', 'amazon-direct', 'kms', 'cross-account', 'ebs'],
    question:
      'A QA account IAM user cannot use a customer managed KMS key from a development account to encrypt EBS volumes, even though the QA IAM policy is correct. Which action allows cross-account key use?',
    options: [
      'Modify the KMS key resource policy in the development account to allow the QA IAM principal to use the key',
      'Create a second KMS customer managed key in QA and grant the QA IAM user permissions to use it',
      'Create an IAM user in the development account with encrypt permissions and permissions to create EBS volumes in QA',
      'Add an explicit IAM allow for kms:Encrypt in the QA account policy for the development account key ARN',
    ],
    correctAnswers: [0],
    explanation:
      'KMS cross-account access requires key policy permissions in the key-owning account, in addition to IAM permissions in the caller account.',
  },
  {
    id: 'soa-priority-amz-005',
    domain: 'reliability-continuity',
    task: '2.4',
    tags: ['soa-c03', 'amazon-direct', 's3', 'crr', 'versioning'],
    question:
      'A company must replicate all new and modified objects from an S3 bucket in us-east-1 to eu-west-1. Which solution meets this requirement?',
    options: [
      'Enable versioning on both source and destination buckets, configure a replication rule on the source bucket, and provide an IAM role for replication',
      'Enable versioning on the destination bucket, configure replication rules on source and destination, and create an IAM replication role',
      'Configure replication on the source bucket, then enable versioning on the source bucket, and create an IAM replication role',
      'Enable versioning only on the source bucket and configure replication by using an existing IAM role',
    ],
    correctAnswers: [0],
    explanation:
      'Cross-Region replication requires versioning on both buckets, replication configuration on the source, and appropriate IAM permissions.',
  },
  {
    id: 'soa-priority-amz-006',
    domain: 'security-compliance',
    task: '4.1',
    tags: ['soa-c03', 'amazon-direct', 'oidc', 'federation', 'cicd'],
    question:
      'A company wants to integrate an external CI/CD system with AWS by using its existing IdP and short-lived credentials, without managing an additional AWS service. Which configuration meets this requirement?',
    options: [
      'Configure an IAM OpenID Connect (OIDC) identity provider and create an IAM web identity role associated with it',
      'Configure an IAM user with access keys and have the IdP manage those long-term keys',
      'Configure IAM Identity Center with the company IdP as the identity source for the CI/CD machine workflow',
      'Configure an IAM user with access keys and use AWS STS with those keys to generate temporary credentials',
    ],
    correctAnswers: [0],
    explanation:
      'OIDC federation with IAM web identity roles provides short-lived credentials using the existing IdP without additional service management.',
  },
  {
    id: 'soa-priority-amz-007',
    domain: 'security-compliance',
    task: '4.6',
    tags: ['soa-c03', 'amazon-direct', 'organizations', 'scp', 'regions'],
    question:
      'A company uses AWS Organizations and must ensure services are not deployed outside us-east-1 and eu-central-1. Which solution meets this requirement with the least operational effort?',
    options: [
      'Create an SCP that denies all actions when the requested Region is not us-east-1 or eu-central-1',
      'Create an SCP that allows all actions only when the requested Region is us-east-1 or eu-central-1',
      'Disable Regions separately in each member account',
      'Disable all other Regions from the management account for all member accounts',
    ],
    correctAnswers: [0],
    explanation:
      'An explicit deny SCP for disallowed Regions provides centralized and consistent enforcement across the organization.',
  },
  {
    id: 'soa-priority-amz-008',
    domain: 'monitoring-remediation',
    task: '1.2',
    tags: ['soa-c03', 'amazon-direct', 'ec2-auto-scaling', 'cpu', 'target-tracking'],
    question:
      'A web application runs on an Auto Scaling group behind an ALB. During peak hours, CPU is high and 503 errors increase. Which action resolves the issue in the most cost-effective way?',
    options: [
      'Configure a target tracking scaling policy based on average CPU utilization',
      'Disable scaling and use a fixed instance count',
      'Configure the ALB to route more traffic to instances with available CPU capacity',
      'Modify the launch template to use a larger instance type',
    ],
    correctAnswers: [0],
    explanation:
      'Target tracking automatically scales capacity based on CPU demand and avoids the overprovisioning risk of static sizing.',
  },
  {
    id: 'soa-priority-amz-009',
    domain: 'monitoring-remediation',
    task: '1.3',
    tags: ['soa-c03', 'amazon-direct', 's3-event-notifications', 'lambda', 'prefix'],
    question:
      'An event-driven system uses S3 Event Notifications to invoke Lambda. Files uploaded to one specific folder are not processed, while other folders work and Lambda logs show no visible errors. Which step should be taken?',
    options: [
      'Ensure the S3 prefix for the S3 Event Notifications is configured correctly',
      'Replace S3 Event Notifications with EventBridge and configure retries and downstream notifications',
      'Increase Lambda timeout and memory allocation',
      'Verify Lambda execution role permissions and add retry logic with exponential backoff',
    ],
    correctAnswers: [0],
    explanation:
      'When only one folder path fails while others succeed, the most likely root cause is incorrect prefix filter configuration.',
  },
  {
    id: 'soa-priority-amz-010',
    domain: 'reliability-continuity',
    task: '2.2',
    tags: ['soa-c03', 'amazon-direct', 'vpc', 'block-public-access', 'networking'],
    question:
      'A CloudOps engineer must block inbound internet traffic to a VPC while retaining outbound internet access. Which solution meets this requirement with the least operational overhead?',
    options: [
      'Set VPC Block Public Access (BPA) to ingress-only mode',
      'Replace the internet gateway with an egress-only internet gateway',
      'Add a NAT gateway security group inbound rule to deny 0.0.0.0/0',
      'Delete the default security group inbound rule that allows 0.0.0.0/0',
    ],
    correctAnswers: [0],
    explanation:
      'VPC BPA ingress-only mode blocks inbound internet access broadly while preserving outbound access with minimal changes.',
  },
  {
    id: 'soa-priority-amz-011',
    domain: 'deployment-automation',
    task: '3.3',
    tags: ['soa-c03', 'amazon-direct', 'ecs', 'deployment', 'rolling'],
    question:
      'A containerized application runs on Amazon ECS behind an ALB. The deployment strategy must provide little to no downtime and be most cost-effective. Which ECS service deployment configuration should be used?',
    options: [
      'Configure a rolling deployment with one target group',
      'Configure a canary deployment with weighted routing',
      'Configure an in-place deployment with one target group',
      'Configure a linear deployment with two target groups',
    ],
    correctAnswers: [0],
    explanation:
      'Rolling deployment with one target group provides low downtime without added infrastructure overhead.',
  },
  {
    id: 'soa-priority-amz-012',
    domain: 'reliability-continuity',
    task: '2.2',
    tags: ['soa-c03', 'amazon-direct', 'vpc-peering', 'routing'],
    question:
      'Two VPCs with non-overlapping CIDRs have an accepted peering connection, and default NACLs are in use. EC2 instances still cannot communicate. How should this be resolved?',
    options: [
      'Update route tables in both VPCs to route peer CIDR traffic through the peering connection',
      'Change one VPC CIDR to overlap with the other',
      'Modify default NACLs to allow all traffic between both VPCs',
      'Update security groups in both VPCs to allow cross-VPC traffic',
    ],
    correctAnswers: [0],
    explanation:
      'VPC peering requires route-table entries in each VPC; without routes, traffic never reaches security-control evaluation.',
  },
  {
    id: 'soa-priority-amz-013',
    domain: 'deployment-automation',
    task: '3.1',
    tags: ['soa-c03', 'amazon-direct', 'cloudformation', 'stacksets', 'drift'],
    question:
      'A company uses CloudFormation StackSets across AWS Organizations and wants to detect manual changes to provisioned resources. Which solution meets this requirement with the least operational effort?',
    options: [
      'Run CloudFormation drift detection on all StackSets at regular intervals',
      'Use AWS CloudTrail to monitor stack-related change events',
      'Configure an SCP that prevents changes to StackSets',
      'Use CloudFormation hooks to detect changes to StackSets',
    ],
    correctAnswers: [0],
    explanation:
      'Drift detection is the native StackSets feature for detecting out-of-band resource changes with minimal custom operations.',
  },
  {
    id: 'soa-priority-amz-014',
    domain: 'monitoring-remediation',
    task: '1.2',
    tags: ['soa-c03', 'amazon-direct', 'lambda', 'cold-start', 'provisioned-concurrency'],
    question:
      'A Lambda-based microservice has higher than expected response time, and Lambda Insights shows extra time in function initialization. Which solution resolves this with the least development effort?',
    options: [
      'Configure provisioned concurrency on the function',
      'Modify the function initialization code',
      'Create another function with the same initialization code and split invocations',
      'Configure reserved concurrency on the function',
    ],
    correctAnswers: [0],
    explanation:
      'Provisioned concurrency pre-initializes execution environments and reduces cold-start initialization latency without code refactoring.',
  },
  {
    id: 'soa-priority-amz-015',
    domain: 'monitoring-remediation',
    task: '1.2',
    tags: ['soa-c03', 'amazon-direct', 'cloudwatch', 'ec2', 'rds'],
    question:
      'A company runs applications on EC2 and data on RDS. It needs key metric monitoring and alarm notifications with the least operational overhead. Which solution meets the requirement?',
    options: [
      'Configure Amazon CloudWatch metrics and CloudWatch alarms for EC2 and RDS',
      'Deploy Lambda collectors and publish metrics to Data Firehose for Redshift analysis',
      'Install SSM Agent and use Systems Manager to monitor EC2 and RDS metrics directly',
      'Use CloudTrail API call monitoring and CloudWatch Logs export to S3',
    ],
    correctAnswers: [0],
    explanation:
      'CloudWatch is the native monitoring and alarm service for EC2 and RDS and requires minimal custom implementation.',
  },
  {
    id: 'soa-priority-amz-016',
    domain: 'reliability-continuity',
    task: '2.4',
    tags: ['soa-c03', 'amazon-direct', 's3', 'vpc-endpoint', 'cost-optimization'],
    question:
      'A batch job uploads 20 GB daily from EC2 instances in private subnets to S3, and the team wants to eliminate the transfer cost for future tests. Which solution meets this requirement?',
    options: [
      'Configure a gateway VPC endpoint for Amazon S3',
      'Configure an interface VPC endpoint for Amazon S3',
      'Transfer the data by using S3 File Gateway',
      'Enable S3 Transfer Acceleration',
    ],
    correctAnswers: [0],
    explanation:
      'S3 gateway endpoints provide private access from VPC subnets and do not incur the hourly/data-processing charges of interface endpoints.',
  },
  {
    id: 'soa-priority-amz-017',
    domain: 'deployment-automation',
    task: '3.2',
    tags: ['soa-c03', 'amazon-direct', 'systems-manager', 'automation', 'state-manager'],
    question:
      'A company needs centralized EC2 management across accounts and Regions with daily patching, weekly health checks, automated remediation, detailed logs, and approval workflows. Which solution meets these requirements with the least operational overhead?',
    options: [
      'Create Systems Manager Automation runbooks for patching, health checks, and remediation, and schedule them with State Manager including approvals',
      'Create Lambda functions triggered by EventBridge and use Step Functions for approvals',
      'Use State Manager command documents for patching and Session Manager for manual remediation',
      'Use AWS Config rules and CloudFormation templates for patch deployment and remediation',
    ],
    correctAnswers: [0],
    explanation:
      'Systems Manager provides built-in cross-account operations, scheduling, approvals, and logging with minimal custom-code overhead.',
  },
  {
    id: 'soa-priority-amz-018',
    domain: 'reliability-continuity',
    task: '2.3',
    tags: ['soa-c03', 'amazon-direct', 'auto-scaling', 'lifecycle-hooks', 'compliance'],
    question:
      'An application on an EC2 Auto Scaling group must copy regulated data from attached EBS volumes to S3 before instance termination. Some instances terminate before copy completes. What should a CloudOps engineer do in normal operating conditions?',
    options: [
      'Configure an EC2 Auto Scaling termination lifecycle hook to place instances in Terminating:Wait, then call complete-lifecycle-action after copy',
      'Set DisableApiTermination to true for EC2 instances in CloudFormation',
      'Set AutoEnableIO to true for the EBS volumes in CloudFormation',
      'Use S3 lifecycle hooks with multipart upload and transfer acceleration before termination',
    ],
    correctAnswers: [0],
    explanation:
      'Termination lifecycle hooks provide a wait state so required copy actions can complete before termination proceeds.',
  },
  {
    id: 'soa-priority-amz-019',
    domain: 'monitoring-remediation',
    task: '1.2',
    tags: ['soa-c03', 'amazon-direct', 'auto-scaling', 'cloudwatch-alarms', 'scale-out'],
    question:
      'A company deploys EC2 Auto Scaling groups across multiple Regions and uses CloudWatch alarms on average CPU > 70% for 5 minutes. Which solution automatically scales out with the least operational overhead?',
    options: [
      'Configure scaling policies directly on each Auto Scaling group to scale out when the CloudWatch alarms are invoked',
      'Create a Lambda function invoked by the alarms to call Auto Scaling APIs',
      'Create Step Functions state machines invoked by alarms to scale out groups',
      'Configure scheduled Systems Manager Automation documents to check alarm state and scale out',
    ],
    correctAnswers: [0],
    explanation:
      'Native Auto Scaling policies tied to CloudWatch alarms provide event-driven scaling with the least custom orchestration.',
  },
  {
    id: 'soa-priority-amz-020',
    domain: 'monitoring-remediation',
    task: '1.2',
    tags: ['soa-c03', 'amazon-direct', 'cloudwatch-logs', 'phi', 'data-protection'],
    question:
      'A medical company needs alerts if any Amazon CloudWatch Logs contain protected health information (PHI). Which solution meets this requirement?',
    options: [
      'Enable CloudWatch Logs data protection policies and create a CloudWatch alarm on the LogEventsWithFindings metric',
      'Enable GuardDuty and create a CloudWatch alarm on GuardDuty sensitive-data findings',
      'Configure Macie, process findings with Lambda, publish a custom metric, and alarm on SensitiveData findings',
      'Configure Macie and create a CloudWatch alarm on SensitiveData findings with SNS notifications',
    ],
    correctAnswers: [0],
    explanation:
      'CloudWatch Logs data protection policies are purpose-built for detecting sensitive data such as PHI in CloudWatch log events.',
  },
]
