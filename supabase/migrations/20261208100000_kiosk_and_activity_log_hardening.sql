-- Security audit, 2026-12-08 (applied to production djsvjflhhgqqqfqpwgjs).
--
-- AIC-01: the shared on-site kiosk account (kiosk@) is an active hr_staff row,
-- so ensure_member() had auto-activated it as an hr_user. HR Portal's QR
-- assessment flow signs applicants' phones into that account and the auth
-- cookie is shared, so it must not reach the sourcing app. ensure_member()
-- only promotes *pending* members, so a disabled row stays disabled.
update sourcing.members set status = 'disabled'
 where email = 'kiosk@thegdevelopments.com';

-- AIC-05: only active members may write activity rows (pending, disabled and
-- HR-Portal-only accounts share this project's auth). ensure_member() logs
-- access requests as SECURITY DEFINER, so it is unaffected.
alter policy activity_log_insert on sourcing.activity_log
  with check (user_id = (select auth.uid()) and (select sourcing.is_active_member()));
