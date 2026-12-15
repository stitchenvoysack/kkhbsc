# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import octobot_commons.constants as commons_constants
if not commons_constants.USE_MINIMAL_LIBS:
    from .google_feed import GoogleServiceFeed
    from .google_feed import TrendTopic
