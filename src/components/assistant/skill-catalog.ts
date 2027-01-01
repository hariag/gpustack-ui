// The API controls access. Both UI surfaces share the same order, group and icon.
import {
  AlertOutlined,
  ApartmentOutlined,
  ApiOutlined,
  BarChartOutlined,
  CloudOutlined,
  CloudServerOutlined,
  ClusterOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  FileOutlined,
  HddOutlined,
  HeartOutlined,
  PieChartOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  VideoCameraOutlined,
  WalletOutlined
} from '@ant-design/icons';
import type { InspectionKind } from './api';

export const groups: Record<InspectionKind, [string, typeof ApiOutlined]> = {
  overview: ['compute', DashboardOutlined],
  alerts: ['compute', AlertOutlined],
  gpu: ['compute', ThunderboltOutlined],
  instances: ['models', DeploymentUnitOutlined],
  deployments: ['models', CloudServerOutlined],
  routes: ['models', ApartmentOutlined],
  usage: ['personal', PieChartOutlined],
  available_models: ['personal', ApiOutlined],
  access: ['personal', SafetyCertificateOutlined],
  media: ['personal', VideoCameraOutlined],
  storage: ['compute', HddOutlined],
  network: ['compute', ClusterOutlined],
  cpu: ['compute', BarChartOutlined],
  clusters: ['compute', CloudOutlined],
  cache: ['models', DatabaseOutlined],
  files: ['models', FileOutlined],
  benchmarks: ['models', DashboardOutlined],
  billing: ['ops', WalletOutlined],
  team_usage: ['ops', TeamOutlined],
  health: ['ops', HeartOutlined]
};
